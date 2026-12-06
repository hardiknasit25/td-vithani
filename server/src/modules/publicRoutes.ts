import crypto from "node:crypto";
import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { generateReference, repository } from "../database/repository.js";

const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many submissions from this IP. Please try again shortly.",
  },
});

const sellerApplicationSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(160),
  email: z.string().trim().email("Valid email address is required").max(180),
  mobileNumber: z
    .string()
    .trim()
    .min(7, "Valid mobile number is required")
    .max(30),
  whatsappNumber: z.string().trim().max(30).optional().default(""),
  city: z.string().trim().min(2, "City is required").max(120),
  state: z.string().trim().min(2, "State is required").max(120),
  country: z.string().trim().min(2, "Country is required").max(120),

  sellerType: z.string().trim().min(2, "Seller category is required").max(80),
  businessName: z.string().trim().max(180).optional().default(""),
  gstNumber: z.string().trim().max(64).optional().default(""),
  businessAddress: z.string().trim().max(500).optional().default(""),
  existingWebsite: z.string().trim().max(300).optional().default(""),
  socialProfile: z.string().trim().max(300).optional().default(""),

  currentlySells: z.boolean().default(false),
  currentSellingChannels: z.array(z.string()).default([]),
  interestedCategories: z.array(z.string()).default([]),
  estimatedMonthlyCapacity: z.string().trim().max(120).optional().default(""),
  preferredSellingChannels: z.array(z.string()).default([]),

  interestedBrands: z.array(z.string()).default([]),
  interestedProducts: z.string().trim().max(500).optional().default(""),
  partnershipType: z.string().trim().min(2, "Select partnership type").max(120),
  additionalMessage: z.string().trim().max(1500).optional().default(""),

  acceptedSellerTerms: z.literal(true, {
    errorMap: () => ({ message: "You must accept the Seller Registration Terms" }),
  }),
  acceptedPrivacyPolicy: z.literal(true, {
    errorMap: () => ({ message: "You must accept the Privacy Policy" }),
  }),
  consentToContact: z.literal(true, {
    errorMap: () => ({ message: "Consent to be contacted is required" }),
  }),
});

const businessEnquirySchema = z.object({
  fullName: z.string().trim().min(2).max(160),
  companyName: z.string().trim().min(2).max(180),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().max(40).optional().default(""),
  partnerType: z.string().trim().min(2).max(120),
  cityRegion: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().min(5).max(2000),
});

const investorEnquirySchema = z.object({
  fullName: z.string().trim().min(2).max(160),
  firmName: z.string().trim().min(2).max(180),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().max(40).optional().default(""),
  enquiryFocus: z.string().trim().min(2).max(140),
  message: z.string().trim().min(5).max(2000),
});

const contactEnquirySchema = z.object({
  fullName: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().max(40).optional().default(""),
  category: z.string().trim().min(2).max(100),
  organization: z.string().trim().max(180).optional().default(""),
  message: z.string().trim().min(5).max(2000),
});

export function createPublicRouter(): Router {
  const router = Router();

  router.get("/bootstrap", (_req, res) => {
    const db = repository.getSnapshot();
    res.json({
      companySettings: db.companySettings,
      brands: db.brands
        .filter((b) => b.status !== "archived")
        .sort((a, b) => a.sortOrder - b.sortOrder),
      categories: db.categories.sort((a, b) => a.sortOrder - b.sortOrder),
      products: db.products.filter((p) => p.status === "published"),
      marketplaces: db.marketplaces
        .filter((m) => m.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder),
      newsPosts: db.newsPosts
        .filter((n) => n.isPublished)
        .sort(
          (a, b) =>
            new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        ),
    });
  });

  router.post("/sellers/apply", submitLimiter, (req, res) => {
    const parsed = sellerApplicationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const input = parsed.data;
    const db = repository.getSnapshot();
    const normalizedEmail = input.email.toLowerCase();
    const normalizedMobile = input.mobileNumber.replace(/\s+/g, "");

    const existingActive = db.sellerApplications.find(
      (app) =>
        (app.email.toLowerCase() === normalizedEmail ||
          app.mobileNumber.replace(/\s+/g, "") === normalizedMobile) &&
        ["pending", "under_review", "approved"].includes(app.status)
    );

    if (existingActive) {
      res.status(409).json({
        error: `An application with this email or mobile number already exists (Reference: ${existingActive.applicationRef}, Status: ${existingActive.status.replace(/_/g, " ")}).`,
        existingRef: existingActive.applicationRef,
        existingStatus: existingActive.status,
      });
      return;
    }

    const now = new Date().toISOString();
    const applicationRef = generateReference("TDV-SEL");

    const record = {
      id: `sel-${crypto.randomUUID().slice(0, 8)}`,
      applicationRef,
      ...input,
      status: "pending" as const,
      adminNotes: "",
      createdAt: now,
      updatedAt: now,
    };

    repository.update((snapshot) => {
      snapshot.sellerApplications.unshift(record);
    });

    res.status(201).json({
      message:
        "Seller application submitted successfully. Our team will review your application and contact you.",
      applicationRef,
      status: record.status,
    });
  });

  router.post("/enquiries/business", submitLimiter, (req, res) => {
    const parsed = businessEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Please check all required fields.",
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const referenceId = generateReference("TDV-BIZ");
    const record = {
      id: `biz-${crypto.randomUUID().slice(0, 8)}`,
      referenceId,
      ...parsed.data,
      status: "new" as const,
      createdAt: new Date().toISOString(),
    };

    repository.update((snapshot) => {
      snapshot.businessEnquiries.unshift(record);
    });

    res.status(201).json({
      message: "Business partnership enquiry submitted.",
      referenceId,
    });
  });

  router.post("/enquiries/investor", submitLimiter, (req, res) => {
    const parsed = investorEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Please check all required fields.",
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const referenceId = generateReference("TDV-INV");
    const record = {
      id: `inv-${crypto.randomUUID().slice(0, 8)}`,
      referenceId,
      ...parsed.data,
      status: "new" as const,
      createdAt: new Date().toISOString(),
    };

    repository.update((snapshot) => {
      snapshot.investorEnquiries.unshift(record);
    });

    res.status(201).json({
      message: "Investor enquiry submitted.",
      referenceId,
    });
  });

  router.post("/enquiries/contact", submitLimiter, (req, res) => {
    const parsed = contactEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Please check all required fields.",
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const referenceId = generateReference("TDV-CON");
    const record = {
      id: `con-${crypto.randomUUID().slice(0, 8)}`,
      referenceId,
      ...parsed.data,
      status: "new" as const,
      createdAt: new Date().toISOString(),
    };

    repository.update((snapshot) => {
      snapshot.contactEnquiries.unshift(record);
    });

    res.status(201).json({
      message: "Contact enquiry submitted.",
      referenceId,
    });
  });

  return router;
}
