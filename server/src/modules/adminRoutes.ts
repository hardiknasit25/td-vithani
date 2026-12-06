import crypto from "node:crypto";
import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { repository } from "../database/repository.js";
import { verifyPassword } from "../database/seed.js";
import {
  type AuthenticatedRequest,
  requireAdmin,
  SESSION_COOKIE_NAME,
  signSessionToken,
} from "../middleware/auth.js";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Please wait a few minutes." },
});

const sellerUpdateSchema = z.object({
  status: z.enum([
    "pending",
    "under_review",
    "approved",
    "rejected",
    "more_info_required",
  ]),
  adminNotes: z.string().max(2000).optional(),
});

export function createAdminRouter(): Router {
  const router = Router();

  router.post("/login", loginLimiter, (req, res) => {
    const email = String(req.body?.email || "")
      .trim()
      .toLowerCase();
    const password = String(req.body?.password || "");

    const db = repository.getSnapshot();
    const user = db.adminUsers.find((u) => u.email.toLowerCase() === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const token = signSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    res.cookie(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 12,
      path: "/",
    });

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  });

  router.post("/logout", (_req, res) => {
    res.clearCookie(SESSION_COOKIE_NAME, { path: "/" });
    res.json({ ok: true });
  });

  router.get("/me", requireAdmin, (req: AuthenticatedRequest, res) => {
    res.json({ user: req.adminUser });
  });

  router.get("/dashboard", requireAdmin, (_req, res) => {
    const db = repository.getSnapshot();
    res.json({
      companySettings: db.companySettings,
      brands: db.brands,
      categories: db.categories,
      products: db.products,
      marketplaces: db.marketplaces,
      sellerApplications: db.sellerApplications,
      businessEnquiries: db.businessEnquiries,
      investorEnquiries: db.investorEnquiries,
      contactEnquiries: db.contactEnquiries,
      newsPosts: db.newsPosts,
      auditLogs: db.auditLogs,
    });
  });

  router.put("/company-settings", requireAdmin, (req: AuthenticatedRequest, res) => {
    const payload = req.body;
    if (!payload?.company?.name) {
      res.status(400).json({ error: "Company name is required" });
      return;
    }

    const updated = repository.update((db) => {
      db.companySettings = payload;
      repository.addAuditLog(
        db,
        req.adminUser!.email,
        "UPDATE_COMPANY_SETTINGS",
        "company_settings",
        "global",
        "Updated company settings"
      );
    });

    res.json({ companySettings: updated.companySettings });
  });

  // Seller Application Management
  router.patch("/sellers/:id", requireAdmin, (req: AuthenticatedRequest, res) => {
    const parsed = sellerUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid status payload" });
      return;
    }

    let updatedRecord = null;
    repository.update((db) => {
      const target = db.sellerApplications.find((s) => s.id === req.params.id);
      if (!target) return;
      target.status = parsed.data.status;
      if (parsed.data.adminNotes !== undefined) {
        target.adminNotes = parsed.data.adminNotes;
      }
      target.reviewedBy = req.adminUser!.email;
      target.reviewedAt = new Date().toISOString();
      target.updatedAt = new Date().toISOString();
      updatedRecord = target;

      repository.addAuditLog(
        db,
        req.adminUser!.email,
        `SELLER_${parsed.data.status.toUpperCase()}`,
        "seller_application",
        target.applicationRef,
        `Changed status to ${parsed.data.status}`
      );
    });

    if (!updatedRecord) {
      res.status(404).json({ error: "Seller application not found" });
      return;
    }

    res.json({ application: updatedRecord });
  });

  router.get("/sellers/export", requireAdmin, (_req, res) => {
    const db = repository.getSnapshot();
    const header = [
      "Reference",
      "Full Name",
      "Email",
      "Mobile",
      "City",
      "State",
      "Country",
      "Seller Type",
      "Business Name",
      "GST Number",
      "Partnership Type",
      "Status",
      "Created At",
    ];
    const escapeCsv = (v: unknown) =>
      `"${String(v ?? "").replace(/"/g, '""')}"`;

    const rows = db.sellerApplications.map((s) =>
      [
        s.applicationRef,
        s.fullName,
        s.email,
        s.mobileNumber,
        s.city,
        s.state,
        s.country,
        s.sellerType,
        s.businessName || "",
        s.gstNumber || "",
        s.partnershipType,
        s.status,
        s.createdAt,
      ]
        .map(escapeCsv)
        .join(",")
    );

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="td-vithani-sellers.csv"'
    );
    res.send([header.join(","), ...rows].join("\n"));
  });

  // Brand Management
  router.post("/brands", requireAdmin, (req: AuthenticatedRequest, res) => {
    const body = req.body;
    if (!body?.name || !body?.slug) {
      res.status(400).json({ error: "Brand name and slug are required" });
      return;
    }

    const now = new Date().toISOString();
    const brand = {
      id: `brand-${crypto.randomUUID().slice(0, 8)}`,
      slug: String(body.slug).trim().toLowerCase(),
      name: String(body.name).trim(),
      tagline: String(body.tagline || "").trim(),
      story: String(body.story || "").trim(),
      philosophy: String(body.philosophy || "").trim(),
      logoText: String(body.logoText || body.name.slice(0, 3)).toUpperCase(),
      heroImageUrl: String(body.heroImageUrl || "/images/hero-editorial.jpg"),
      officialWebsiteUrl: String(body.officialWebsiteUrl || ""),
      categories: Array.isArray(body.categories) ? body.categories : [],
      status: (body.status || "active") as "active" | "upcoming" | "archived",
      isFeatured: Boolean(body.isFeatured ?? true),
      sortOrder: Number(body.sortOrder || 10),
      createdAt: now,
      updatedAt: now,
    };

    repository.update((db) => {
      db.brands.push(brand);
      repository.addAuditLog(
        db,
        req.adminUser!.email,
        "CREATE_BRAND",
        "brand",
        brand.id,
        `Created brand ${brand.name}`
      );
    });

    res.status(201).json({ brand });
  });

  router.put("/brands/:id", requireAdmin, (req: AuthenticatedRequest, res) => {
    let found = null;
    repository.update((db) => {
      const idx = db.brands.findIndex((b) => b.id === req.params.id);
      if (idx === -1) return;
      db.brands[idx] = {
        ...db.brands[idx],
        ...req.body,
        updatedAt: new Date().toISOString(),
      };
      found = db.brands[idx];
      repository.addAuditLog(
        db,
        req.adminUser!.email,
        "UPDATE_BRAND",
        "brand",
        found.id,
        `Updated brand ${found.name}`
      );
    });

    if (!found) {
      res.status(404).json({ error: "Brand not found" });
      return;
    }
    res.json({ brand: found });
  });

  router.delete("/brands/:id", requireAdmin, (req: AuthenticatedRequest, res) => {
    repository.update((db) => {
      db.brands = db.brands.filter((b) => b.id !== req.params.id);
      repository.addAuditLog(
        db,
        req.adminUser!.email,
        "DELETE_BRAND",
        "brand",
        String(req.params.id),
        "Deleted brand"
      );
    });
    res.json({ ok: true });
  });

  // Product Management
  router.post("/products", requireAdmin, (req: AuthenticatedRequest, res) => {
    const body = req.body;
    if (!body?.name || !body?.slug || !body?.brandId || !body?.categoryId) {
      res.status(400).json({
        error: "Product name, slug, brand, and category are required",
      });
      return;
    }

    const now = new Date().toISOString();
    const product = {
      id: `prod-${crypto.randomUUID().slice(0, 8)}`,
      brandId: String(body.brandId),
      categoryId: String(body.categoryId),
      slug: String(body.slug).trim().toLowerCase(),
      name: String(body.name).trim(),
      shortDescription: String(body.shortDescription || "").trim(),
      fullDescription: String(body.fullDescription || "").trim(),
      features: Array.isArray(body.features) ? body.features : [],
      ingredientsOrSpecs: String(body.ingredientsOrSpecs || ""),
      usageInfo: String(body.usageInfo || ""),
      packagingAndSize: String(body.packagingAndSize || ""),
      images:
        Array.isArray(body.images) && body.images.length > 0
          ? body.images
          : ["/images/collection-showcase.jpg"],
      listings: Array.isArray(body.listings) ? body.listings : [],
      isFeatured: Boolean(body.isFeatured ?? false),
      status: (body.status || "published") as "published" | "draft" | "archived",
      createdAt: now,
      updatedAt: now,
    };

    repository.update((db) => {
      db.products.unshift(product);
      repository.addAuditLog(
        db,
        req.adminUser!.email,
        "CREATE_PRODUCT",
        "product",
        product.id,
        `Created product ${product.name}`
      );
    });

    res.status(201).json({ product });
  });

  router.put("/products/:id", requireAdmin, (req: AuthenticatedRequest, res) => {
    let found = null;
    repository.update((db) => {
      const idx = db.products.findIndex((p) => p.id === req.params.id);
      if (idx === -1) return;
      db.products[idx] = {
        ...db.products[idx],
        ...req.body,
        updatedAt: new Date().toISOString(),
      };
      found = db.products[idx];
      repository.addAuditLog(
        db,
        req.adminUser!.email,
        "UPDATE_PRODUCT",
        "product",
        found.id,
        `Updated product ${found.name}`
      );
    });

    if (!found) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json({ product: found });
  });

  router.delete("/products/:id", requireAdmin, (req: AuthenticatedRequest, res) => {
    repository.update((db) => {
      db.products = db.products.filter((p) => p.id !== req.params.id);
      repository.addAuditLog(
        db,
        req.adminUser!.email,
        "DELETE_PRODUCT",
        "product",
        String(req.params.id),
        "Deleted product"
      );
    });
    res.json({ ok: true });
  });

  // Marketplace toggle & URL updates
  router.put("/marketplaces/:id", requireAdmin, (req: AuthenticatedRequest, res) => {
    let found = null;
    repository.update((db) => {
      const idx = db.marketplaces.findIndex((m) => m.id === req.params.id);
      if (idx === -1) return;
      db.marketplaces[idx] = {
        ...db.marketplaces[idx],
        ...req.body,
      };
      found = db.marketplaces[idx];
      repository.addAuditLog(
        db,
        req.adminUser!.email,
        "UPDATE_MARKETPLACE",
        "marketplace",
        found.id,
        `Updated marketplace ${found.name} (active: ${found.isActive})`
      );
    });

    if (!found) {
      res.status(404).json({ error: "Marketplace not found" });
      return;
    }
    res.json({ marketplace: found });
  });

  // Enquiry status updates
  router.patch("/enquiries/:type/:id", requireAdmin, (req: AuthenticatedRequest, res) => {
    const { type, id } = req.params;
    const status = req.body?.status as "new" | "in_progress" | "closed";
    if (!["new", "in_progress", "closed"].includes(status)) {
      res.status(400).json({ error: "Invalid enquiry status" });
      return;
    }

    let updated = false;
    repository.update((db) => {
      const list =
        type === "business"
          ? db.businessEnquiries
          : type === "investor"
            ? db.investorEnquiries
            : db.contactEnquiries;
      const item = list.find((e) => e.id === id);
      if (!item) return;
      item.status = status;
      updated = true;
      repository.addAuditLog(
        db,
        req.adminUser!.email,
        "UPDATE_ENQUIRY_STATUS",
        `${type}_enquiry`,
        item.referenceId,
        `Marked as ${status}`
      );
    });

    if (!updated) {
      res.status(404).json({ error: "Enquiry not found" });
      return;
    }
    res.json({ ok: true });
  });

  // News management
  router.post("/news", requireAdmin, (req: AuthenticatedRequest, res) => {
    const body = req.body;
    if (!body?.title || !body?.slug) {
      res.status(400).json({ error: "Title and slug are required" });
      return;
    }

    const post = {
      id: `news-${crypto.randomUUID().slice(0, 8)}`,
      slug: String(body.slug).trim().toLowerCase(),
      category: String(body.category || "Company Announcement"),
      title: String(body.title).trim(),
      excerpt: String(body.excerpt || "").trim(),
      content: String(body.content || "").trim(),
      coverImageUrl: String(body.coverImageUrl || "/images/hero-editorial.jpg"),
      isPublished: Boolean(body.isPublished ?? true),
      publishedAt: new Date().toISOString(),
    };

    repository.update((db) => {
      db.newsPosts.unshift(post);
      repository.addAuditLog(
        db,
        req.adminUser!.email,
        "CREATE_NEWS",
        "news",
        post.id,
        `Published article ${post.title}`
      );
    });

    res.status(201).json({ post });
  });

  router.delete("/news/:id", requireAdmin, (req: AuthenticatedRequest, res) => {
    repository.update((db) => {
      db.newsPosts = db.newsPosts.filter((n) => n.id !== req.params.id);
    });
    res.json({ ok: true });
  });

  return router;
}
