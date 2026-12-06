import type { CompanySettings, PublicBootstrapData } from "@/types/site";

/**
 * Central Corporate, Brand, Product & Marketplace Configuration
 * ---------------------------------------------------------------------------
 * Update all verified company details, brands, products, marketplaces, and
 * contact emails in this file. Unverified metrics or certifications are omitted.
 */
export const companyConfig: CompanySettings = {
  company: {
    name: "TD Vithani",
    legalName: "TD Vithani (Update in src/config/company.ts)",
    tagline: "Building Brands. Creating Value. Growing Together.",
    positioning: "One Company. Multiple Brands. Endless Opportunities.",
    description:
      "TD Vithani is a consumer products company focused on building brands, developing quality products in Beauty, Cosmetics, Skincare and Personal Care, and expanding opportunities through a growing network of sellers and digital marketplaces.",
    foundedYear: "Update in company.ts",
    headquarters: "Update in company.ts",
    industries: ["Beauty", "Cosmetics", "Skincare", "Personal Care"],
  },
  contact: {
    generalEmail: "contact@tdvithani.com",
    sellerEmail: "sellers@tdvithani.com",
    partnershipEmail: "partnerships@tdvithani.com",
    investorEmail: "investors@tdvithani.com",
    phone: "Update Phone in company.ts",
    whatsapp: "",
    address: "Update Corporate Address in company.ts",
    operatingHours: "Mon – Sat · Business Hours",
  },
  links: {
    officialShoppingWebsite: "https://shop.tdvithani.com",
    instagram: "",
    facebook: "",
    linkedin: "",
  },
  integrations: {
    // Paste your deployed Google Apps Script Web App URL here, OR set
    // VITE_GOOGLE_SHEETS_WEBHOOK_URL in Vercel Environment Variables.
    googleSheetWebAppUrl:
      import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL || "",
  },
};

export const SELLER_CATEGORIES = [
  "Individual Seller",
  "Retail Store",
  "Online Reseller",
  "Marketplace Seller",
  "Distributor",
  "Wholesaler",
  "Salon / Beauty Professional",
  "Pharmacy",
  "Other",
] as const;

export const SELLING_CHANNEL_OPTIONS = [
  "Offline Store",
  "Amazon",
  "Flipkart",
  "Meesho",
  "Instagram / Social Commerce",
  "Own Website",
  "Other",
] as const;

export const PARTNER_TYPES = [
  {
    title: "Distributors & Regional Stockists",
    description:
      "Structured supply and territory collaboration discussions for regional product distribution.",
  },
  {
    title: "Wholesale Partners",
    description:
      "Bulk procurement and commercial terms evaluated directly by the TD Vithani business team.",
  },
  {
    title: "Retail Chains, Pharmacies & Salons",
    description:
      "Multi-store shelf placement, salon backbar/retail offerings, and brand display coordination.",
  },
  {
    title: "Corporate & Institutional Buyers",
    description:
      "Custom brand collaborations, corporate gifting, and strategic sourcing enquiries.",
  },
] as const;

export const siteBootstrapData: PublicBootstrapData = {
  companySettings: companyConfig,
  brands: [
    {
      id: "brand-tdv-botanicals",
      slug: "td-vithani-essentials",
      name: "TD Vithani Essentials",
      tagline: "Thoughtful Everyday Skincare & Personal Care",
      story:
        "TD Vithani Essentials represents our foundational consumer line dedicated to dependable daily skincare and personal care rituals designed for modern households.",
      philosophy:
        "Focused on balanced formulations, transparent product information, and accessible everyday care without unnecessary complexity.",
      logoText: "TDV",
      heroImageUrl: "/images/hero-editorial.jpg",
      officialWebsiteUrl: "https://shop.tdvithani.com",
      categories: ["Skincare", "Haircare", "Personal Care"],
      status: "active",
      isFeatured: true,
      sortOrder: 1,
    },
    {
      id: "brand-aura-color",
      slug: "tdv-color-studio",
      name: "TDV Color Studio",
      tagline: "Clean, Skin-Friendly Everyday Cosmetics",
      story:
        "Developed within the TD Vithani brand portfolio to bring lightweight, comfortable color cosmetics infused with conditioning skincare ingredients.",
      philosophy:
        "Color cosmetics should feel as gentle as skincare—designed for effortless daily wear across diverse skin tones.",
      logoText: "TCS",
      heroImageUrl: "/images/collection-showcase.jpg",
      officialWebsiteUrl: "https://shop.tdvithani.com",
      categories: ["Cosmetics", "Skincare"],
      status: "active",
      isFeatured: true,
      sortOrder: 2,
    },
    {
      id: "brand-future-expansion",
      slug: "brand-portfolio-expansion",
      name: "Upcoming Portfolio Brand",
      tagline: "Expanding Into Specialized Personal Care Categories",
      story:
        "TD Vithani is structured as a scalable multi-brand house. Additional specialized consumer brands can be added dynamically through the Admin CMS as they launch.",
      philosophy:
        "Data-driven brand architecture built to support new product verticals, targeted customer segments, and wider seller opportunities.",
      logoText: "NEW",
      heroImageUrl: "/images/formulation-craft.jpg",
      officialWebsiteUrl: "",
      categories: ["Skincare", "Personal Care"],
      status: "upcoming",
      isFeatured: true,
      sortOrder: 3,
    },
  ],
  categories: [
    {
      id: "cat-skincare",
      slug: "skincare",
      name: "Skincare",
      description:
        "Daily barrier-supporting cleansers, serums, moisturizers, and sun care essentials.",
      sortOrder: 1,
    },
    {
      id: "cat-cosmetics",
      slug: "cosmetics",
      name: "Cosmetics",
      description:
        "Skin-first everyday color cosmetics crafted for comfort and breathable finish.",
      sortOrder: 2,
    },
    {
      id: "cat-haircare",
      slug: "haircare",
      name: "Haircare",
      description:
        "Nourishing scalp serums, botanical oils, and gentle cleansing rituals.",
      sortOrder: 3,
    },
    {
      id: "cat-personal-care",
      slug: "personal-care",
      name: "Personal Care",
      description:
        "Everyday bath, body hydration, and gentle grooming formulations.",
      sortOrder: 4,
    },
  ],
  products: [
    {
      id: "prod-barrier-serum",
      brandId: "brand-tdv-botanicals",
      categoryId: "cat-skincare",
      slug: "hydrating-barrier-repair-serum",
      name: "Hydrating Barrier Repair Serum",
      shortDescription:
        "Lightweight daily facial serum formulated for skin hydration and moisture-barrier comfort.",
      fullDescription:
        "Designed for daily morning and evening skincare routines, this fast-absorbing serum focuses on lightweight hydration and comfortable skin conditioning without heavy residue.",
      features: [
        "Lightweight, non-sticky fluid texture suitable for daily layering",
        "Supports skin hydration and soft, supple feel",
        "Packaged in a UV-protective frosted dropper bottle",
      ],
      ingredientsOrSpecs:
        "Placeholder specification — update exact INCI ingredient list in Admin Products Manager.",
      usageInfo:
        "Apply 2–3 drops onto clean, slightly damp skin morning and evening, followed by moisturizer.",
      packagingAndSize: "30 ml Frosted Glass Dropper Bottle",
      images: ["/images/hero-editorial.jpg", "/images/formulation-craft.jpg"],
      listings: [
        {
          id: "lst-1",
          marketplaceId: "mkt-official",
          listingUrl: "https://shop.tdvithani.com",
          ctaLabel: "Buy on Official Website",
          isActive: true,
        },
        {
          id: "lst-2",
          marketplaceId: "mkt-amazon",
          listingUrl: "https://www.amazon.in",
          ctaLabel: "View on Amazon",
          isActive: true,
        },
      ],
      isFeatured: true,
      status: "published",
    },
    {
      id: "prod-botanical-hair-elixir",
      brandId: "brand-tdv-botanicals",
      categoryId: "cat-haircare",
      slug: "botanical-nourishing-hair-elixir",
      name: "Botanical Nourishing Hair Elixir",
      shortDescription:
        "Conditioning botanical oil blend for smoother lengths, scalp comfort, and natural shine.",
      fullDescription:
        "A balanced hair and scalp conditioning elixir crafted to soften dry strands, reduce friction during detangling, and support everyday hair manageability.",
      features: [
        "Non-greasy finish suitable for pre-wash oiling or post-wash smoothing",
        "Formulated for dry, frizz-prone hair textures",
        "Precision pump / dropper dispensing",
      ],
      ingredientsOrSpecs:
        "Placeholder specification — update exact botanical oil blend & batch specs in Admin Products Manager.",
      usageInfo:
        "Warm a small amount between palms and massage into scalp or smooth over mid-lengths and ends.",
      packagingAndSize: "100 ml Amber Glass Bottle",
      images: [
        "/images/collection-showcase.jpg",
        "/images/formulation-craft.jpg",
      ],
      listings: [
        {
          id: "lst-3",
          marketplaceId: "mkt-official",
          listingUrl: "https://shop.tdvithani.com",
          ctaLabel: "Buy on Official Website",
          isActive: true,
        },
        {
          id: "lst-4",
          marketplaceId: "mkt-flipkart",
          listingUrl: "https://www.flipkart.com",
          ctaLabel: "View on Flipkart",
          isActive: true,
        },
      ],
      isFeatured: true,
      status: "published",
    },
    {
      id: "prod-velvet-lip-cheek-tint",
      brandId: "brand-aura-color",
      categoryId: "cat-cosmetics",
      slug: "conditioning-velvet-lip-cheek-tint",
      name: "Conditioning Velvet Lip & Cheek Tint",
      shortDescription:
        "Buildable multi-use color tint designed for comfortable, breathable daily wear.",
      fullDescription:
        "A multi-purpose cosmetic tint combining soft buildable pigment with emollient conditioning agents for effortless everyday application on lips and cheeks.",
      features: [
        "Dual-use tint for lips and cheeks",
        "Soft-matte cushion finish that feels comfortable all day",
        "Compact travel-ready packaging",
      ],
      ingredientsOrSpecs:
        "Placeholder specification — update shade names and cosmetic INCI list in Admin Products Manager.",
      usageInfo:
        "Dab onto lips or apples of cheeks and blend gently with fingertips or a brush.",
      packagingAndSize: "10 g Compact Tube",
      images: ["/images/collection-showcase.jpg", "/images/hero-editorial.jpg"],
      listings: [
        {
          id: "lst-5",
          marketplaceId: "mkt-official",
          listingUrl: "https://shop.tdvithani.com",
          ctaLabel: "Buy on Official Website",
          isActive: true,
        },
        {
          id: "lst-6",
          marketplaceId: "mkt-meesho",
          listingUrl: "https://www.meesho.com",
          ctaLabel: "View on Meesho",
          isActive: true,
        },
      ],
      isFeatured: true,
      status: "published",
    },
  ],
  marketplaces: [
    {
      id: "mkt-official",
      slug: "official-store",
      name: "Official Shopping Website",
      ownershipType: "official_store",
      tagline: "Company-Operated D2C Storefront",
      description:
        "TD Vithani's dedicated online shopping website for direct consumer orders, payments, shipping, and order tracking.",
      baseUrl: "https://shop.tdvithani.com",
      accentColor: "#9E6343",
      isActive: true,
      sortOrder: 1,
    },
    {
      id: "mkt-amazon",
      slug: "amazon",
      name: "Amazon",
      ownershipType: "external_marketplace",
      tagline: "External Marketplace Listing",
      description:
        "Configure live Amazon brand store or listing URLs via Admin Marketplace Manager.",
      baseUrl: "https://www.amazon.in",
      accentColor: "#C47D1D",
      isActive: true,
      sortOrder: 2,
    },
    {
      id: "mkt-flipkart",
      slug: "flipkart",
      name: "Flipkart",
      ownershipType: "external_marketplace",
      tagline: "External Marketplace Listing",
      description:
        "Configure live Flipkart seller/product listing URLs via Admin Marketplace Manager.",
      baseUrl: "https://www.flipkart.com",
      accentColor: "#2874F0",
      isActive: true,
      sortOrder: 3,
    },
    {
      id: "mkt-meesho",
      slug: "meesho",
      name: "Meesho",
      ownershipType: "external_marketplace",
      tagline: "External Marketplace Listing",
      description:
        "Configure live Meesho catalog links via Admin Marketplace Manager.",
      baseUrl: "https://www.meesho.com",
      accentColor: "#9F2089",
      isActive: true,
      sortOrder: 4,
    },
  ],
  newsPosts: [
    {
      id: "news-corp-portal-launch",
      slug: "td-vithani-launches-corporate-and-open-seller-platform",
      category: "Company Announcement",
      title:
        "TD Vithani Launches Corporate Hub & Open Seller Registration Portal",
      excerpt:
        "Introducing our central corporate platform showcasing our brand portfolio, marketplace channels, and an open registration program for sellers.",
      content:
        "TD Vithani has launched its dedicated corporate website to unite brand storytelling, product information, and business opportunities under one roof.\n\nWhile direct consumer purchases continue on our official shopping website and external marketplaces, this corporate hub makes it easier for individuals, retail stores, online resellers, salons, pharmacies, and distributors to learn about our brands and apply to become a TD Vithani seller.",
      coverImageUrl: "/images/hero-editorial.jpg",
      isPublished: true,
      publishedAt: new Date().toISOString(),
    },
  ],
};
