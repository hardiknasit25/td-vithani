export type BrandStatus = "active" | "upcoming" | "archived";
export type ProductStatus = "published" | "draft" | "archived";
export type MarketplaceOwnershipType =
  | "official_store"
  | "external_marketplace"
  | "retail_partner";

export type SellerApplicationStatus =
  | "pending"
  | "under_review"
  | "approved"
  | "rejected"
  | "more_info_required";

export type EnquiryStatus = "new" | "in_progress" | "closed";

export interface CompanySettings {
  company: {
    name: string;
    legalName: string;
    tagline: string;
    positioning: string;
    description: string;
    foundedYear: string;
    headquarters: string;
    industries: string[];
  };
  contact: {
    generalEmail: string;
    sellerEmail: string;
    partnershipEmail: string;
    investorEmail: string;
    phone: string;
    whatsapp: string;
    address: string;
    operatingHours: string;
  };
  links: {
    officialShoppingWebsite: string;
    instagram: string;
    facebook: string;
    linkedin: string;
  };
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  story: string;
  philosophy: string;
  logoText: string;
  heroImageUrl: string;
  officialWebsiteUrl: string;
  categories: string[];
  status: BrandStatus;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  sortOrder: number;
}

export interface ProductListing {
  id: string;
  marketplaceId: string;
  listingUrl: string;
  ctaLabel: string;
  isActive: boolean;
}

export interface Product {
  id: string;
  brandId: string;
  categoryId: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  ingredientsOrSpecs: string;
  usageInfo: string;
  packagingAndSize: string;
  images: string[];
  listings: ProductListing[];
  isFeatured: boolean;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Marketplace {
  id: string;
  slug: string;
  name: string;
  ownershipType: MarketplaceOwnershipType;
  tagline: string;
  description: string;
  baseUrl: string;
  accentColor: string;
  isActive: boolean;
  sortOrder: number;
}

export interface SellerApplication {
  id: string;
  applicationRef: string;
  // Section A — Personal Info
  fullName: string;
  email: string;
  mobileNumber: string;
  whatsappNumber?: string;
  city: string;
  state: string;
  country: string;
  // Section B — Business Info
  sellerType: string;
  businessName?: string;
  gstNumber?: string;
  businessAddress?: string;
  existingWebsite?: string;
  socialProfile?: string;
  // Section C — Selling Experience
  currentlySells: boolean;
  currentSellingChannels: string[];
  interestedCategories: string[];
  estimatedMonthlyCapacity?: string;
  preferredSellingChannels: string[];
  // Section D — Partnership Interest
  interestedBrands: string[];
  interestedProducts?: string;
  partnershipType: string;
  additionalMessage?: string;
  // Section E — Consent
  acceptedSellerTerms: boolean;
  acceptedPrivacyPolicy: boolean;
  consentToContact: boolean;
  // Review Metadata
  status: SellerApplicationStatus;
  adminNotes: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BusinessEnquiry {
  id: string;
  referenceId: string;
  fullName: string;
  companyName: string;
  email: string;
  phone?: string;
  partnerType: string;
  cityRegion?: string;
  message: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
}

export interface InvestorEnquiry {
  id: string;
  referenceId: string;
  fullName: string;
  firmName: string;
  email: string;
  phone?: string;
  enquiryFocus: string;
  message: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
}

export interface ContactEnquiry {
  id: string;
  referenceId: string;
  fullName: string;
  email: string;
  phone?: string;
  category: string;
  organization?: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface NewsPost {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  isPublished: boolean;
  publishedAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: "super_admin" | "reviewer";
}

export interface AuditLog {
  id: string;
  adminEmail: string;
  action: string;
  targetType: string;
  targetId: string;
  details: string;
  createdAt: string;
}

export interface DatabaseSnapshot {
  companySettings: CompanySettings;
  brands: Brand[];
  categories: ProductCategory[];
  products: Product[];
  marketplaces: Marketplace[];
  sellerApplications: SellerApplication[];
  businessEnquiries: BusinessEnquiry[];
  investorEnquiries: InvestorEnquiry[];
  contactEnquiries: ContactEnquiry[];
  newsPosts: NewsPost[];
  adminUsers: AdminUser[];
  auditLogs: AuditLog[];
}
