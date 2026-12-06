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
  integrations?: {
    googleSheetWebAppUrl: string;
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

export interface PublicBootstrapData {
  companySettings: CompanySettings;
  brands: Brand[];
  categories: ProductCategory[];
  products: Product[];
  marketplaces: Marketplace[];
  newsPosts: NewsPost[];
}
