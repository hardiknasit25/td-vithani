import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Download,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { apiRequest } from "@/lib/api";
import type {
  Brand,
  CompanySettings,
  Marketplace,
  NewsPost,
  Product,
  ProductCategory,
  SellerApplicationStatus,
} from "@/types/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface SellerApplicationRecord {
  id: string;
  applicationRef: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  whatsappNumber?: string;
  city: string;
  state: string;
  country: string;
  sellerType: string;
  businessName?: string;
  gstNumber?: string;
  businessAddress?: string;
  existingWebsite?: string;
  socialProfile?: string;
  currentlySells: boolean;
  currentSellingChannels: string[];
  interestedCategories: string[];
  estimatedMonthlyCapacity?: string;
  preferredSellingChannels: string[];
  interestedBrands: string[];
  interestedProducts?: string;
  partnershipType: string;
  additionalMessage?: string;
  status: SellerApplicationStatus;
  adminNotes: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
}

interface AdminDashboardPayload {
  companySettings: CompanySettings;
  brands: Brand[];
  categories: ProductCategory[];
  products: Product[];
  marketplaces: Marketplace[];
  sellerApplications: SellerApplicationRecord[];
  businessEnquiries: Array<{
    id: string;
    referenceId: string;
    fullName: string;
    companyName: string;
    email: string;
    partnerType: string;
    cityRegion?: string;
    message: string;
    status: "new" | "in_progress" | "closed";
    createdAt: string;
  }>;
  investorEnquiries: Array<{
    id: string;
    referenceId: string;
    fullName: string;
    firmName: string;
    email: string;
    enquiryFocus: string;
    message: string;
    status: "new" | "in_progress" | "closed";
    createdAt: string;
  }>;
  contactEnquiries: Array<{
    id: string;
    referenceId: string;
    fullName: string;
    email: string;
    category: string;
    organization?: string;
    message: string;
    status: "new" | "in_progress" | "closed";
    createdAt: string;
  }>;
  newsPosts: NewsPost[];
  auditLogs: Array<{
    id: string;
    adminEmail: string;
    action: string;
    targetType: string;
    targetId: string;
    details: string;
    createdAt: string;
  }>;
}

export function AdminDashboardPage() {
  const { refresh: refreshPublicSite } = useSiteData();
  const location = useLocation();
  const defaultTab = location.pathname.includes("/admin/sellers")
    ? "sellers"
    : "overview";

  const [activeTab, setActiveTab] = React.useState(defaultTab);
  const [adminUser, setAdminUser] = React.useState<AdminUser | null>(null);
  const [checkingAuth, setCheckingAuth] = React.useState(true);
  const [loginEmail, setLoginEmail] = React.useState("admin@tdvithani.com");
  const [loginPassword, setLoginPassword] = React.useState("");
  const [authError, setAuthError] = React.useState<string | null>(null);

  const [dashboard, setDashboard] = React.useState<AdminDashboardPayload | null>(
    null
  );
  const [feedback, setFeedback] = React.useState<string | null>(null);

  // Seller filters & inspection modal
  const [sellerSearch, setSellerSearch] = React.useState("");
  const [sellerStatusFilter, setSellerStatusFilter] = React.useState("all");
  const [selectedSeller, setSelectedSeller] =
    React.useState<SellerApplicationRecord | null>(null);
  const [sellerReviewStatus, setSellerReviewStatus] =
    React.useState<SellerApplicationStatus>("pending");
  const [sellerNotes, setSellerNotes] = React.useState("");

  // Brand creation form
  const [newBrandName, setNewBrandName] = React.useState("");
  const [newBrandSlug, setNewBrandSlug] = React.useState("");
  const [newBrandTagline, setNewBrandTagline] = React.useState("");
  const [newBrandStory, setNewBrandStory] = React.useState("");

  // Product creation form
  const [newProdName, setNewProdName] = React.useState("");
  const [newProdSlug, setNewProdSlug] = React.useState("");
  const [newProdBrandId, setNewProdBrandId] = React.useState("");
  const [newProdCategoryId, setNewProdCategoryId] = React.useState("");
  const [newProdShort, setNewProdShort] = React.useState("");
  const [newProdSize, setNewProdSize] = React.useState("");
  const [newProdStoreUrl, setNewProdStoreUrl] = React.useState("");

  // News form
  const [newsTitle, setNewsTitle] = React.useState("");
  const [newsSlug, setNewsSlug] = React.useState("");
  const [newsExcerpt, setNewsExcerpt] = React.useState("");
  const [newsContent, setNewsContent] = React.useState("");

  // Company Settings draft
  const [settingsDraft, setSettingsDraft] =
    React.useState<CompanySettings | null>(null);

  const loadDashboard = React.useCallback(async () => {
    const payload = await apiRequest<AdminDashboardPayload>(
      "/api/admin/dashboard"
    );
    setDashboard(payload);
    setSettingsDraft(payload.companySettings);
    if (!newProdBrandId && payload.brands[0]) {
      setNewProdBrandId(payload.brands[0].id);
    }
    if (!newProdCategoryId && payload.categories[0]) {
      setNewProdCategoryId(payload.categories[0].id);
    }
  }, [newProdBrandId, newProdCategoryId]);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await apiRequest<{ user: AdminUser }>("/api/admin/me");
        setAdminUser(res.user);
        await loadDashboard();
      } catch {
        setAdminUser(null);
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [loadDashboard]);

  const notify = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await apiRequest<{ user: AdminUser }>("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      setAdminUser(res.user);
      await loadDashboard();
    } catch (err) {
      setAuthError((err as Error).message);
    }
  };

  const handleLogout = async () => {
    await apiRequest("/api/admin/logout", { method: "POST" });
    setAdminUser(null);
    setDashboard(null);
  };

  const handleUpdateSeller = async () => {
    if (!selectedSeller) return;
    await apiRequest(`/api/admin/sellers/${selectedSeller.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        status: sellerReviewStatus,
        adminNotes: sellerNotes,
      }),
    });
    setSelectedSeller(null);
    await loadDashboard();
    notify(`Updated seller ${selectedSeller.applicationRef}`);
  };

  const handleCreateBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrandName.trim() || !newBrandSlug.trim()) return;
    await apiRequest("/api/admin/brands", {
      method: "POST",
      body: JSON.stringify({
        name: newBrandName,
        slug: newBrandSlug,
        tagline: newBrandTagline || "TD Vithani Portfolio Brand",
        story: newBrandStory || "Brand story configurable in Admin CMS.",
        philosophy: "Built with quality and consumer trust.",
        categories: ["Skincare", "Personal Care"],
      }),
    });
    setNewBrandName("");
    setNewBrandSlug("");
    setNewBrandTagline("");
    setNewBrandStory("");
    await loadDashboard();
    await refreshPublicSite();
    notify("Brand created successfully.");
  };

  const handleDeleteBrand = async (id: string) => {
    await apiRequest(`/api/admin/brands/${id}`, { method: "DELETE" });
    await loadDashboard();
    await refreshPublicSite();
    notify("Brand deleted.");
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim() || !newProdSlug.trim()) return;
    await apiRequest("/api/admin/products", {
      method: "POST",
      body: JSON.stringify({
        name: newProdName,
        slug: newProdSlug,
        brandId: newProdBrandId,
        categoryId: newProdCategoryId,
        shortDescription:
          newProdShort || "TD Vithani personal care product showcase.",
        fullDescription:
          newProdShort || "TD Vithani personal care product showcase.",
        packagingAndSize: newProdSize || "Standard Retail Pack",
        features: ["Details configurable via Admin CMS"],
        listings: newProdStoreUrl
          ? [
              {
                id: `lst-${Date.now()}`,
                marketplaceId: "mkt-official",
                listingUrl: newProdStoreUrl,
                ctaLabel: "Buy on Official Website",
                isActive: true,
              },
            ]
          : [],
      }),
    });
    setNewProdName("");
    setNewProdSlug("");
    setNewProdShort("");
    setNewProdSize("");
    setNewProdStoreUrl("");
    await loadDashboard();
    await refreshPublicSite();
    notify("Product published to showcase.");
  };

  const handleDeleteProduct = async (id: string) => {
    await apiRequest(`/api/admin/products/${id}`, { method: "DELETE" });
    await loadDashboard();
    await refreshPublicSite();
    notify("Product removed.");
  };

  const handleToggleMarketplace = async (mkt: Marketplace) => {
    await apiRequest(`/api/admin/marketplaces/${mkt.id}`, {
      method: "PUT",
      body: JSON.stringify({ isActive: !mkt.isActive }),
    });
    await loadDashboard();
    await refreshPublicSite();
    notify(`${mkt.name} visibility updated.`);
  };

  const handleUpdateEnquiryStatus = async (
    type: "business" | "investor" | "contact",
    id: string,
    status: "new" | "in_progress" | "closed"
  ) => {
    await apiRequest(`/api/admin/enquiries/${type}/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    await loadDashboard();
    notify("Enquiry status updated.");
  };

  const handlePublishNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsSlug.trim()) return;
    await apiRequest("/api/admin/news", {
      method: "POST",
      body: JSON.stringify({
        title: newsTitle,
        slug: newsSlug,
        excerpt: newsExcerpt,
        content: newsContent,
      }),
    });
    setNewsTitle("");
    setNewsSlug("");
    setNewsExcerpt("");
    setNewsContent("");
    await loadDashboard();
    await refreshPublicSite();
    notify("Article published.");
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsDraft) return;
    await apiRequest("/api/admin/company-settings", {
      method: "PUT",
      body: JSON.stringify(settingsDraft),
    });
    await loadDashboard();
    await refreshPublicSite();
    notify("Company settings saved.");
  };

  if (checkingAuth) {
    return (
      <div className="py-28 text-center text-sm text-taupe">
        Checking administrator session...
      </div>
    );
  }

  if (!adminUser) {
    return (
      <section className="py-16 sm:py-24 px-4">
        <div className="mx-auto max-w-md">
          <Card className="bg-white border-border-warm shadow-lg">
            <CardContent className="p-7 sm:p-9 space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-espresso text-champagne">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="font-serif text-2xl font-semibold text-espresso">
                    Admin Portal Login
                  </h1>
                  <p className="text-xs text-taupe">
                    TD Vithani Corporate CMS & Seller Review
                  </p>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-espresso">
                    Admin Email
                  </label>
                  <Input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-espresso">
                    Password
                  </label>
                  <Input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter admin password"
                  />
                </div>

                {authError && (
                  <p className="text-xs text-red-600">{authError}</p>
                )}

                <Button type="submit" className="w-full" size="lg">
                  Sign In to Admin
                </Button>
              </form>

              <div className="rounded-xl bg-ivory-dark/70 p-3.5 text-xs text-taupe space-y-1">
                <p className="font-semibold text-espresso">
                  Local Development Credentials
                </p>
                <p>
                  Email: <code>admin@tdvithani.com</code> · Default Password:{" "}
                  <code>ChangeMe123!</code> (configure via <code>server/.env</code>)
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  const sellers = (dashboard?.sellerApplications || []).filter((s) => {
    if (sellerStatusFilter !== "all" && s.status !== sellerStatusFilter) {
      return false;
    }
    if (sellerSearch.trim()) {
      const q = sellerSearch.toLowerCase();
      const hay =
        `${s.applicationRef} ${s.fullName} ${s.email} ${s.city} ${s.businessName || ""}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });

  const pendingSellerCount = (dashboard?.sellerApplications || []).filter(
    (s) => s.status === "pending"
  ).length;

  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-warm pb-6">
          <div>
            <Badge variant="bronze" className="mb-2">
              <ShieldCheck className="h-3.5 w-3.5" />
              Signed in as {adminUser.email}
            </Badge>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso">
              TD Vithani Admin Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => void loadDashboard()}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link to="/">View Public Site</Link>
            </Button>
            <Button variant="default" size="sm" onClick={handleLogout}>
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </Button>
          </div>
        </div>

        {feedback && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {feedback}
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sellers">
              Sellers ({dashboard?.sellerApplications.length || 0})
            </TabsTrigger>
            <TabsTrigger value="brands">
              Brands ({dashboard?.brands.length || 0})
            </TabsTrigger>
            <TabsTrigger value="products">
              Products ({dashboard?.products.length || 0})
            </TabsTrigger>
            <TabsTrigger value="marketplaces">Marketplaces</TabsTrigger>
            <TabsTrigger value="enquiries">Enquiries</TabsTrigger>
            <TabsTrigger value="news">News & Settings</TabsTrigger>
          </TabsList>

          {/* OVERVIEW */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-white">
                <CardContent className="p-5">
                  <p className="text-xs text-taupe">Pending Seller Apps</p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-espresso">
                    {pendingSellerCount}
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardContent className="p-5">
                  <p className="text-xs text-taupe">Total Brands</p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-espresso">
                    {dashboard?.brands.length || 0}
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardContent className="p-5">
                  <p className="text-xs text-taupe">Published Products</p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-espresso">
                    {dashboard?.products.length || 0}
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white">
                <CardContent className="p-5">
                  <p className="text-xs text-taupe">Total Enquiries</p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-espresso">
                    {(dashboard?.businessEnquiries.length || 0) +
                      (dashboard?.investorEnquiries.length || 0) +
                      (dashboard?.contactEnquiries.length || 0)}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white">
              <CardContent className="p-6 space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  Recent Admin Audit Logs
                </h2>
                {dashboard?.auditLogs.length === 0 ? (
                  <p className="text-sm text-taupe">No audit actions yet.</p>
                ) : (
                  <div className="space-y-2 max-h-72 overflow-y-auto">
                    {dashboard?.auditLogs.map((log) => (
                      <div
                        key={log.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-warm bg-ivory/60 px-4 py-2.5 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-espresso">
                            {log.action}
                          </span>{" "}
                          · <span className="text-taupe">{log.details}</span>
                        </div>
                        <span className="text-taupe">
                          {new Date(log.createdAt).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* SELLERS MANAGEMENT (/admin/sellers) */}
          <TabsContent value="sellers" className="space-y-5">
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="flex flex-1 gap-3 max-w-xl">
                <div className="relative flex-1">
                  <Search className="h-4 w-4 text-taupe absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    value={sellerSearch}
                    onChange={(e) => setSellerSearch(e.target.value)}
                    placeholder="Search reference, name, email, city..."
                    className="pl-9"
                  />
                </div>
                <select
                  value={sellerStatusFilter}
                  onChange={(e) => setSellerStatusFilter(e.target.value)}
                  className="rounded-xl border border-border-warm bg-white px-3.5 py-2.5 text-sm leading-6 text-espresso"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="under_review">Under Review</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="more_info_required">More Info Required</option>
                </select>
              </div>

              <Button variant="outline" asChild>
                <a href="/api/admin/sellers/export">
                  <Download className="h-4 w-4" />
                  Export CSV
                </a>
              </Button>
            </div>

            {sellers.length === 0 ? (
              <Card className="bg-white">
                <CardContent className="p-8 text-center text-sm text-taupe">
                  No seller applications match your filter yet.
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {sellers.map((s) => (
                  <Card key={s.id} className="bg-white">
                    <CardContent className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="bronze">{s.applicationRef}</Badge>
                          <Badge variant="outline" className="capitalize">
                            {s.status.replace(/_/g, " ")}
                          </Badge>
                          <span className="text-xs text-taupe">
                            {new Date(s.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="font-serif text-xl font-semibold text-espresso">
                          {s.fullName}{" "}
                          {s.businessName ? `— ${s.businessName}` : ""}
                        </p>
                        <p className="text-xs text-taupe">
                          {s.sellerType} · {s.city}, {s.state} · {s.email} ·{" "}
                          {s.mobileNumber}
                        </p>
                      </div>

                      <Button
                        size="sm"
                        onClick={() => {
                          setSelectedSeller(s);
                          setSellerReviewStatus(s.status);
                          setSellerNotes(s.adminNotes || "");
                        }}
                      >
                        Review Application
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* BRANDS */}
          <TabsContent value="brands" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5 bg-white h-fit">
              <CardContent className="p-6 space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  Add New Brand
                </h2>
                <form onSubmit={handleCreateBrand} className="space-y-3">
                  <Input
                    required
                    value={newBrandName}
                    onChange={(e) => setNewBrandName(e.target.value)}
                    placeholder="Brand Name"
                  />
                  <Input
                    required
                    value={newBrandSlug}
                    onChange={(e) => setNewBrandSlug(e.target.value)}
                    placeholder="url-slug (e.g. glow-botanicals)"
                  />
                  <Input
                    value={newBrandTagline}
                    onChange={(e) => setNewBrandTagline(e.target.value)}
                    placeholder="Tagline"
                  />
                  <Textarea
                    value={newBrandStory}
                    onChange={(e) => setNewBrandStory(e.target.value)}
                    placeholder="Brand story"
                  />
                  <Button type="submit" className="w-full">
                    <Plus className="h-4 w-4" />
                    Add Brand
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="lg:col-span-7 space-y-3">
              {dashboard?.brands.map((b) => (
                <Card key={b.id} className="bg-white">
                  <CardContent className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-serif text-xl font-semibold text-espresso">
                          {b.name}
                        </h3>
                        <Badge variant="outline">{b.status}</Badge>
                      </div>
                      <p className="text-xs text-taupe mt-1">
                        /{b.slug} · {b.tagline}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => void handleDeleteBrand(b.id)}
                      title="Delete brand"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* PRODUCTS */}
          <TabsContent value="products" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5 bg-white h-fit">
              <CardContent className="p-6 space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  Add Product Showcase Item
                </h2>
                <form onSubmit={handleCreateProduct} className="space-y-3">
                  <Input
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="Product Name"
                  />
                  <Input
                    required
                    value={newProdSlug}
                    onChange={(e) => setNewProdSlug(e.target.value)}
                    placeholder="product-slug"
                  />
                  <select
                    value={newProdBrandId}
                    onChange={(e) => setNewProdBrandId(e.target.value)}
                    className="flex h-11 w-full rounded-xl border border-border-warm bg-white px-3 text-sm"
                  >
                    {dashboard?.brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={newProdCategoryId}
                    onChange={(e) => setNewProdCategoryId(e.target.value)}
                    className="flex h-11 w-full rounded-xl border border-border-warm bg-white px-3 text-sm"
                  >
                    {dashboard?.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <Input
                    value={newProdSize}
                    onChange={(e) => setNewProdSize(e.target.value)}
                    placeholder="Packaging & Size (e.g. 50 ml Jar)"
                  />
                  <Input
                    value={newProdStoreUrl}
                    onChange={(e) => setNewProdStoreUrl(e.target.value)}
                    placeholder="External Official Store URL (optional)"
                  />
                  <Textarea
                    value={newProdShort}
                    onChange={(e) => setNewProdShort(e.target.value)}
                    placeholder="Product description"
                  />
                  <Button type="submit" className="w-full">
                    <Plus className="h-4 w-4" />
                    Publish Product
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="lg:col-span-7 space-y-3">
              {dashboard?.products.map((p) => (
                <Card key={p.id} className="bg-white">
                  <CardContent className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-espresso">
                        {p.name}
                      </h3>
                      <p className="text-xs text-taupe mt-1">
                        /{p.slug} · {p.packagingAndSize}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => void handleDeleteProduct(p.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* MARKETPLACES */}
          <TabsContent value="marketplaces" className="space-y-3">
            {dashboard?.marketplaces.map((m) => (
              <Card key={m.id} className="bg-white">
                <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-xl font-semibold text-espresso">
                        {m.name}
                      </h3>
                      <Badge variant={m.isActive ? "default" : "outline"}>
                        {m.isActive ? "Active on Public Site" : "Hidden"}
                      </Badge>
                    </div>
                    <p className="text-xs text-taupe mt-1">{m.baseUrl}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void handleToggleMarketplace(m)}
                  >
                    {m.isActive ? "Hide Platform" : "Activate Platform"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* ENQUIRIES */}
          <TabsContent value="enquiries" className="space-y-6">
            {[
              {
                title: "Business Partnership Enquiries",
                type: "business" as const,
                items:
                  dashboard?.businessEnquiries.map((e) => ({
                    id: e.id,
                    ref: e.referenceId,
                    who: `${e.fullName} (${e.companyName})`,
                    sub: `${e.partnerType} · ${e.email}`,
                    msg: e.message,
                    status: e.status,
                  })) || [],
              },
              {
                title: "Investor Enquiries",
                type: "investor" as const,
                items:
                  dashboard?.investorEnquiries.map((e) => ({
                    id: e.id,
                    ref: e.referenceId,
                    who: `${e.fullName} (${e.firmName})`,
                    sub: `${e.enquiryFocus} · ${e.email}`,
                    msg: e.message,
                    status: e.status,
                  })) || [],
              },
              {
                title: "General Contact Enquiries",
                type: "contact" as const,
                items:
                  dashboard?.contactEnquiries.map((e) => ({
                    id: e.id,
                    ref: e.referenceId,
                    who: e.fullName,
                    sub: `${e.category} · ${e.email}`,
                    msg: e.message,
                    status: e.status,
                  })) || [],
              },
            ].map((group) => (
              <Card key={group.title} className="bg-white">
                <CardContent className="p-6 space-y-3">
                  <h2 className="font-serif text-2xl font-semibold text-espresso">
                    {group.title} ({group.items.length})
                  </h2>
                  {group.items.length === 0 ? (
                    <p className="text-sm text-taupe">No enquiries yet.</p>
                  ) : (
                    group.items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-border-warm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Badge variant="bronze">{item.ref}</Badge>
                            <span className="text-xs text-taupe">
                              {item.sub}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-espresso">
                            {item.who}
                          </p>
                          <p className="text-xs text-taupe">{item.msg}</p>
                        </div>
                        <select
                          value={item.status}
                          onChange={(e) =>
                            void handleUpdateEnquiryStatus(
                              group.type,
                              item.id,
                              e.target.value as "new" | "in_progress" | "closed"
                            )
                          }
                          className="h-9 rounded-lg border border-border-warm px-3 text-xs bg-white"
                        >
                          <option value="new">New</option>
                          <option value="in_progress">In Progress</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* NEWS & COMPANY SETTINGS */}
          <TabsContent value="news" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-6 bg-white">
              <CardContent className="p-6 space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  Company Settings
                </h2>
                {settingsDraft && (
                  <form onSubmit={handleSaveSettings} className="space-y-3">
                    <Input
                      value={settingsDraft.company.name}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          company: {
                            ...settingsDraft.company,
                            name: e.target.value,
                          },
                        })
                      }
                      placeholder="Company Name"
                    />
                    <Input
                      value={settingsDraft.company.legalName}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          company: {
                            ...settingsDraft.company,
                            legalName: e.target.value,
                          },
                        })
                      }
                      placeholder="Legal Entity Name"
                    />
                    <Input
                      value={settingsDraft.company.headquarters}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          company: {
                            ...settingsDraft.company,
                            headquarters: e.target.value,
                          },
                        })
                      }
                      placeholder="Headquarters"
                    />
                    <Input
                      value={settingsDraft.contact.sellerEmail}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          contact: {
                            ...settingsDraft.contact,
                            sellerEmail: e.target.value,
                          },
                        })
                      }
                      placeholder="Seller Email"
                    />
                    <Input
                      value={settingsDraft.contact.address}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          contact: {
                            ...settingsDraft.contact,
                            address: e.target.value,
                          },
                        })
                      }
                      placeholder="Corporate Address"
                    />
                    <Button type="submit">Save Company Settings</Button>
                  </form>
                )}
              </CardContent>
            </Card>

            <Card className="lg:col-span-6 bg-white">
              <CardContent className="p-6 space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  Publish News & Update
                </h2>
                <form onSubmit={handlePublishNews} className="space-y-3">
                  <Input
                    required
                    value={newsTitle}
                    onChange={(e) => setNewsTitle(e.target.value)}
                    placeholder="Article Title"
                  />
                  <Input
                    required
                    value={newsSlug}
                    onChange={(e) => setNewsSlug(e.target.value)}
                    placeholder="article-url-slug"
                  />
                  <Input
                    value={newsExcerpt}
                    onChange={(e) => setNewsExcerpt(e.target.value)}
                    placeholder="Short excerpt"
                  />
                  <Textarea
                    value={newsContent}
                    onChange={(e) => setNewsContent(e.target.value)}
                    placeholder="Full article content"
                  />
                  <Button type="submit">Publish Article</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Seller Inspection Modal */}
        <Dialog
          open={Boolean(selectedSeller)}
          onOpenChange={(open) => !open && setSelectedSeller(null)}
        >
          <DialogContent>
            {selectedSeller && (
              <>
                <DialogHeader>
                  <Badge variant="bronze" className="w-fit mb-1">
                    {selectedSeller.applicationRef}
                  </Badge>
                  <DialogTitle>{selectedSeller.fullName}</DialogTitle>
                  <DialogDescription>
                    {selectedSeller.sellerType} · {selectedSeller.city},{" "}
                    {selectedSeller.state}, {selectedSeller.country}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-4 space-y-4 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-ivory-dark/50 p-4">
                    <div>
                      <p className="text-xs text-taupe">Email & Mobile</p>
                      <p className="font-medium">{selectedSeller.email}</p>
                      <p className="font-medium">
                        {selectedSeller.mobileNumber}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-taupe">Business / GST</p>
                      <p className="font-medium">
                        {selectedSeller.businessName || "Individual"}
                      </p>
                      <p className="text-xs text-taupe">
                        GST: {selectedSeller.gstNumber || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-taupe">Partnership Type</p>
                      <p className="font-medium">
                        {selectedSeller.partnershipType}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-taupe">Interested Brands</p>
                      <p className="font-medium">
                        {selectedSeller.interestedBrands.join(", ") || "All"}
                      </p>
                    </div>
                  </div>

                  {selectedSeller.additionalMessage && (
                    <div className="rounded-xl border border-border-warm p-3.5 text-xs text-espresso">
                      <strong>Applicant Notes:</strong>{" "}
                      {selectedSeller.additionalMessage}
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-espresso block">
                      Review Decision Status
                    </label>
                    <select
                      value={sellerReviewStatus}
                      onChange={(e) =>
                        setSellerReviewStatus(
                          e.target.value as SellerApplicationStatus
                        )
                      }
                      className="flex w-full rounded-xl border border-border-warm bg-white px-3.5 py-2.5 text-sm leading-6"
                    >
                      <option value="pending">Pending</option>
                      <option value="under_review">Under Review</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                      <option value="more_info_required">
                        More Information Required
                      </option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-espresso block">
                      Internal Admin Notes
                    </label>
                    <Textarea
                      value={sellerNotes}
                      onChange={(e) => setSellerNotes(e.target.value)}
                      placeholder="Add internal review notes..."
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedSeller(null)}
                    >
                      Cancel
                    </Button>
                    <Button onClick={() => void handleUpdateSeller()}>
                      Save Review Decision
                    </Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
