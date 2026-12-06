import * as React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Layers,
  MessageSquare,
  Send,
  ShieldAlert,
  Store,
  TrendingUp,
} from "lucide-react";
import {
  SELLER_CATEGORIES,
  SELLING_CHANNEL_OPTIONS,
} from "@/config/company";
import { useSiteData } from "@/context/SiteDataContext";
import {
  buildMailtoUrl,
  generateClientReference,
  submitToGoogleSheet,
} from "@/lib/submission";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";

const sellerFormSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  email: z.string().trim().email("Valid email address is required"),
  mobileNumber: z.string().trim().min(7, "Valid mobile number is required"),
  whatsappNumber: z.string().trim().optional(),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().min(2, "State is required"),
  country: z.string().trim().min(2, "Country is required"),

  sellerType: z.string().min(2, "Please select a seller category"),
  businessName: z.string().trim().optional(),
  gstNumber: z.string().trim().optional(),
  businessAddress: z.string().trim().optional(),
  existingWebsite: z.string().trim().optional(),
  socialProfile: z.string().trim().optional(),

  currentlySells: z.boolean(),
  currentSellingChannels: z.array(z.string()),
  interestedCategories: z.array(z.string()),
  estimatedMonthlyCapacity: z.string().trim().optional(),
  preferredSellingChannels: z.array(z.string()),

  interestedBrands: z.array(z.string()),
  interestedProducts: z.string().trim().optional(),
  partnershipType: z.string().min(2, "Please choose a partnership type"),
  additionalMessage: z.string().trim().optional(),

  acceptedSellerTerms: z.boolean().refine((v) => v === true, {
    message: "You must accept the Seller Registration Terms",
  }),
  acceptedPrivacyPolicy: z.boolean().refine((v) => v === true, {
    message: "You must accept the Privacy Policy",
  }),
  consentToContact: z.boolean().refine((v) => v === true, {
    message: "Please consent to be contacted regarding your application",
  }),
});

type SellerFormValues = z.infer<typeof sellerFormSchema>;

const sellerBenefits = [
  {
    icon: Layers,
    title: "Access to Product Portfolio",
    description:
      "Explore product lines across Beauty, Cosmetics, Skincare, Haircare, and Personal Care.",
  },
  {
    icon: Store,
    title: "Multi-Brand Opportunities",
    description:
      "Apply to sell across current and upcoming brands within the TD Vithani ecosystem.",
  },
  {
    icon: ClipboardCheck,
    title: "Product & Brand Information",
    description:
      "Receive structured brand guidelines, product specifications, and visual reference materials upon approval.",
  },
  {
    icon: MessageSquare,
    title: "Direct Business Communication",
    description:
      "Dedicated onboarding review and direct follow-up from the TD Vithani seller team.",
  },
  {
    icon: TrendingUp,
    title: "Online & Offline Growth Paths",
    description:
      "Open to retail shop owners, salons, pharmacies, marketplace sellers, distributors, and individuals.",
  },
];

export function SellerRegistrationSection({
  compactCtaOnly = false,
}: {
  compactCtaOnly?: boolean;
}) {
  const { data } = useSiteData();
  const [submitResult, setSubmitResult] = React.useState<{
    applicationRef: string;
    summary: string;
    mailtoHref: string;
    mode: "sheets" | "email_fallback";
  } | null>(null);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);

  const form = useForm<SellerFormValues>({
    resolver: zodResolver(sellerFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      mobileNumber: "",
      whatsappNumber: "",
      city: "",
      state: "",
      country: "India",
      sellerType: "Individual Seller",
      businessName: "",
      gstNumber: "",
      businessAddress: "",
      existingWebsite: "",
      socialProfile: "",
      currentlySells: false,
      currentSellingChannels: [],
      interestedCategories: [],
      estimatedMonthlyCapacity: "",
      preferredSellingChannels: [],
      interestedBrands: [],
      interestedProducts: "",
      partnershipType: "Reseller / Retail Seller",
      additionalMessage: "",
      acceptedSellerTerms: false,
      acceptedPrivacyPolicy: false,
      consentToContact: false,
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = form;

  const selectedSellerType = watch("sellerType");
  const currentlySells = watch("currentlySells");
  const currentSellingChannels = watch("currentSellingChannels");
  const interestedCategories = watch("interestedCategories");
  const preferredSellingChannels = watch("preferredSellingChannels");
  const interestedBrands = watch("interestedBrands");

  const toggleArrayField = (
    field:
      | "currentSellingChannels"
      | "interestedCategories"
      | "preferredSellingChannels"
      | "interestedBrands",
    current: string[],
    value: string
  ) => {
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setValue(field, next, { shouldDirty: true });
  };

  const onSubmit = async (values: SellerFormValues) => {
    setSubmitError(null);
    const applicationRef = generateClientReference("TDV-SEL");
    const summary = [
      `Application Reference: ${applicationRef}`,
      `Seller Category: ${values.sellerType}`,
      `Partnership Type: ${values.partnershipType}`,
      `Full Name: ${values.fullName}`,
      `Email: ${values.email}`,
      `Mobile: ${values.mobileNumber}`,
      `WhatsApp: ${values.whatsappNumber || "N/A"}`,
      `Location: ${values.city}, ${values.state}, ${values.country}`,
      `Business / Store Name: ${values.businessName || "Individual"}`,
      `GST Number: ${values.gstNumber || "N/A"}`,
      `Business Address: ${values.businessAddress || "N/A"}`,
      `Website / Social: ${values.existingWebsite || values.socialProfile || "N/A"}`,
      `Currently Sells: ${values.currentlySells ? "Yes" : "No"}`,
      `Current Channels: ${values.currentSellingChannels.join(", ") || "None"}`,
      `Interested Categories: ${values.interestedCategories.join(", ") || "All"}`,
      `Preferred Channels: ${values.preferredSellingChannels.join(", ") || "Not specified"}`,
      `Estimated Monthly Capacity: ${values.estimatedMonthlyCapacity || "N/A"}`,
      `Interested Brands: ${values.interestedBrands.join(", ") || "All"}`,
      `Interested Products: ${values.interestedProducts || "N/A"}`,
      `Notes: ${values.additionalMessage || "N/A"}`,
    ].join("\n");

    const mailtoHref = buildMailtoUrl(
      data.companySettings.contact.sellerEmail,
      `[TD Vithani Seller Application] ${applicationRef} — ${values.fullName}`,
      summary
    );

    try {
      const sheetRes = await submitToGoogleSheet(
        data.companySettings.integrations?.googleSheetWebAppUrl,
        {
          formType: "seller_application",
          referenceId: applicationRef,
          submittedAt: new Date().toISOString(),
          fullName: values.fullName,
          email: values.email,
          mobileNumber: values.mobileNumber,
          whatsappNumber: values.whatsappNumber || "",
          city: values.city,
          state: values.state,
          country: values.country,
          sellerType: values.sellerType,
          businessName: values.businessName || "",
          gstNumber: values.gstNumber || "",
          businessAddress: values.businessAddress || "",
          existingWebsite: values.existingWebsite || "",
          socialProfile: values.socialProfile || "",
          currentlySells: values.currentlySells ? "Yes" : "No",
          currentSellingChannels: values.currentSellingChannels.join(", "),
          interestedCategories: values.interestedCategories.join(", "),
          estimatedMonthlyCapacity: values.estimatedMonthlyCapacity || "",
          preferredSellingChannels: values.preferredSellingChannels.join(", "),
          interestedBrands: values.interestedBrands.join(", "),
          interestedProducts: values.interestedProducts || "",
          partnershipType: values.partnershipType,
          additionalMessage: values.additionalMessage || "",
        }
      );

      setSubmitResult({
        applicationRef,
        summary,
        mailtoHref,
        mode: sheetRes.mode,
      });
      form.reset();
    } catch (err) {
      setSubmitError((err as Error).message);
    }
  };

  const handleCopySummary = async () => {
    if (!submitResult) return;
    try {
      await navigator.clipboard.writeText(submitResult.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  if (compactCtaOnly) {
    return (
      <section className="py-16 sm:py-24 bg-espresso text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <Badge variant="darkOutline">Open Seller Network</Badge>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ivory">
              Become a TD Vithani Seller. Grow With Our Brands.
            </h2>
            <p className="text-base text-ivory/75 leading-relaxed">
              Join the growing TD Vithani seller network. Whether you are an
              individual entrepreneur, retailer, distributor, or online seller,
              submit your application for review by our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button variant="bronze" size="lg" asChild>
              <Link to="/become-a-seller">
                Register as a Seller
                <Send className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-ivory/25 text-ivory hover:bg-white/10"
            >
              <Link to="/business-partnerships">Business Partnerships</Link>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-16 pb-20">
      {/* Seller Hero Banner */}
      <section className="bg-espresso text-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <Badge variant="darkOutline">
              <Store className="h-3.5 w-3.5 text-champagne" />
              Open Seller Registration
            </Badge>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-ivory">
              Become a TD Vithani Seller. Grow With Our Brands.
            </h1>
            <p className="text-base sm:text-lg text-ivory/80 leading-relaxed">
              Join the growing TD Vithani seller network. Whether you are an
              individual entrepreneur, retailer, distributor or online seller,
              explore the opportunity to sell our products and grow your
              business with us.
            </p>
            <div className="pt-2">
              <Button variant="bronze" size="lg" asChild>
                <a href="#seller-registration-form">Register as a Seller</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Seller Benefits */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal>
          <div className="max-w-2xl mb-8">
            <Badge variant="bronze">Why Partner With TD Vithani</Badge>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
              Seller Benefits & Support
            </h2>
            <p className="mt-2 text-sm text-taupe">
              Commercial terms, product eligibility, and supply arrangements are
              finalized only after application review and formal approval.
            </p>
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sellerBenefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Card className="h-full bg-white/85 border-border-warm">
                  <CardContent className="p-6 space-y-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ivory-dark text-bronze">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-espresso">
                      {b.title}
                    </h3>
                    <p className="text-sm text-taupe leading-relaxed">
                      {b.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Open Seller Registration Form */}
      <section
        id="seller-registration-form"
        className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"
      >
        {/* Important Policy Notice */}
        <div className="mb-8 rounded-2xl border border-bronze/30 bg-ivory-dark/70 p-5 flex items-start gap-3.5">
          <ShieldAlert className="h-5 w-5 text-bronze mt-0.5 shrink-0" />
          <div className="text-xs sm:text-sm text-espresso space-y-1">
            <p className="font-semibold">
              Open Application Policy &amp; Review Notice
            </p>
            <p className="text-taupe leading-relaxed">
              Registration is open to individuals and businesses alike.
              Submitting this form prepares your structured seller application
              to send directly to{" "}
              <span className="font-medium text-espresso">
                {data.companySettings.contact.sellerEmail}
              </span>
              . Applications are reviewed by TD Vithani before authorized seller
              approval is granted.
            </p>
          </div>
        </div>

        <Card className="bg-white border-border-warm shadow-lg">
          <CardContent className="p-6 sm:p-10">
            {submitResult ? (
              <div className="py-6 space-y-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <Badge variant="bronze">
                    Application Reference: {submitResult.applicationRef}
                  </Badge>
                  <h3 className="font-serif text-3xl font-semibold text-espresso">
                    {submitResult.mode === "sheets"
                      ? "Seller Application Submitted"
                      : "Seller Application Ready to Send"}
                  </h3>
                  <p className="text-sm sm:text-base text-taupe leading-relaxed">
                    {submitResult.mode === "sheets"
                      ? "Your seller application has been recorded for review by the TD Vithani team. Please save your reference ID."
                      : `Click Send via Email App below to send your application to ${data.companySettings.contact.sellerEmail}, or copy the structured summary.`}
                  </p>
                </div>

                <pre className="rounded-2xl border border-border-warm bg-ivory p-4 text-xs text-espresso whitespace-pre-wrap font-sans leading-relaxed max-h-64 overflow-y-auto">
                  {submitResult.summary}
                </pre>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button variant="default" asChild>
                    <a href={submitResult.mailtoHref}>
                      <Send className="h-4 w-4" />
                      Send via Email App
                    </a>
                  </Button>
                  <Button variant="outline" onClick={handleCopySummary}>
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    {copied ? "Copied Summary" : "Copy Summary"}
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setSubmitResult(null)}
                  >
                    Submit Another Application
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-espresso">
                    Seller Registration Application
                  </h2>
                  <p className="mt-1 text-sm text-taupe">
                    Complete the five sections below to register your interest in
                    selling TD Vithani products.
                  </p>
                </div>

                {/* Seller Categories Quick Selector */}
                <div className="space-y-3">
                  <label className="text-xs font-semibold uppercase tracking-wider text-bronze block">
                    Select Your Seller Category *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {SELLER_CATEGORIES.map((category) => {
                      const active = selectedSellerType === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() =>
                            setValue("sellerType", category, {
                              shouldValidate: true,
                            })
                          }
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                            active
                              ? "border-espresso bg-espresso text-ivory shadow-sm"
                              : "border-border-warm bg-ivory/60 text-espresso hover:border-bronze"
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                  {errors.sellerType && (
                    <p className="text-xs text-red-600">
                      {errors.sellerType.message}
                    </p>
                  )}
                </div>

                {/* Section A — Personal Information */}
                <div className="space-y-4 border-t border-border-warm pt-7">
                  <h3 className="font-serif text-2xl font-semibold text-espresso">
                    Section A — Personal Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Full Name *
                      </label>
                      <Input
                        {...register("fullName")}
                        placeholder="Enter your full name"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-600">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        {...register("email")}
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Mobile Number *
                      </label>
                      <Input
                        {...register("mobileNumber")}
                        placeholder="+91 98XXX XXXXX"
                      />
                      {errors.mobileNumber && (
                        <p className="text-xs text-red-600">
                          {errors.mobileNumber.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        WhatsApp Number (Optional)
                      </label>
                      <Input
                        {...register("whatsappNumber")}
                        placeholder="If different from mobile"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        City *
                      </label>
                      <Input {...register("city")} placeholder="City" />
                      {errors.city && (
                        <p className="text-xs text-red-600">
                          {errors.city.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        State *
                      </label>
                      <Input {...register("state")} placeholder="State" />
                      {errors.state && (
                        <p className="text-xs text-red-600">
                          {errors.state.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-xs font-semibold text-espresso">
                        Country *
                      </label>
                      <Input {...register("country")} placeholder="Country" />
                      {errors.country && (
                        <p className="text-xs text-red-600">
                          {errors.country.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section B — Business Information */}
                <div className="space-y-4 border-t border-border-warm pt-7">
                  <h3 className="font-serif text-2xl font-semibold text-espresso">
                    Section B — Business Information (Optional for Individuals)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Business / Store Name
                      </label>
                      <Input
                        {...register("businessName")}
                        placeholder="Store, salon, or company name"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        GST Number (Optional)
                      </label>
                      <Input
                        {...register("gstNumber")}
                        placeholder="If registered"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-xs font-semibold text-espresso">
                        Business Address
                      </label>
                      <Input
                        {...register("businessAddress")}
                        placeholder="Shop / office address"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Existing Website
                      </label>
                      <Input
                        {...register("existingWebsite")}
                        placeholder="https://..."
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Social Media Profile
                      </label>
                      <Input
                        {...register("socialProfile")}
                        placeholder="Instagram / Facebook / LinkedIn URL"
                      />
                    </div>
                  </div>
                </div>

                {/* Section C — Selling Experience */}
                <div className="space-y-5 border-t border-border-warm pt-7">
                  <h3 className="font-serif text-2xl font-semibold text-espresso">
                    Section C — Selling Experience
                  </h3>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-espresso block">
                      Do you currently sell products?
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setValue("currentlySells", true)}
                        className={`rounded-full px-5 py-2 text-xs font-medium border cursor-pointer ${
                          currentlySells
                            ? "bg-espresso text-ivory border-espresso"
                            : "bg-white text-espresso border-border-warm"
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setValue("currentlySells", false)}
                        className={`rounded-full px-5 py-2 text-xs font-medium border cursor-pointer ${
                          !currentlySells
                            ? "bg-espresso text-ivory border-espresso"
                            : "bg-white text-espresso border-border-warm"
                        }`}
                      >
                        No, I am starting new
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-espresso block">
                      Where do you currently sell? (Select all that apply)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SELLING_CHANNEL_OPTIONS.map((ch) => {
                        const checked = currentSellingChannels.includes(ch);
                        return (
                          <button
                            key={ch}
                            type="button"
                            onClick={() =>
                              toggleArrayField(
                                "currentSellingChannels",
                                currentSellingChannels,
                                ch
                              )
                            }
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                              checked
                                ? "bg-bronze text-ivory border-bronze"
                                : "bg-ivory/70 text-espresso border-border-warm hover:border-bronze"
                            }`}
                          >
                            {ch}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-espresso block">
                      Interested Product Categories
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {data.categories.map((cat) => {
                        const checked = interestedCategories.includes(cat.name);
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() =>
                              toggleArrayField(
                                "interestedCategories",
                                interestedCategories,
                                cat.name
                              )
                            }
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                              checked
                                ? "bg-espresso text-ivory border-espresso"
                                : "bg-ivory/70 text-espresso border-border-warm hover:border-bronze"
                            }`}
                          >
                            {cat.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Estimated Monthly Selling Capacity (Optional)
                      </label>
                      <Input
                        {...register("estimatedMonthlyCapacity")}
                        placeholder="e.g. Small starter batch / 50+ units"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Preferred Selling Channels
                      </label>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {["Offline Retail", "Online Store", "Social / WhatsApp", "Marketplaces"].map(
                          (pref) => {
                            const checked =
                              preferredSellingChannels.includes(pref);
                            return (
                              <button
                                key={pref}
                                type="button"
                                onClick={() =>
                                  toggleArrayField(
                                    "preferredSellingChannels",
                                    preferredSellingChannels,
                                    pref
                                  )
                                }
                                className={`rounded-full border px-3 py-1 text-[11px] font-medium cursor-pointer ${
                                  checked
                                    ? "bg-bronze text-ivory border-bronze"
                                    : "bg-white text-espresso border-border-warm"
                                }`}
                              >
                                {pref}
                              </button>
                            );
                          }
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section D — Partnership Interest */}
                <div className="space-y-4 border-t border-border-warm pt-7">
                  <h3 className="font-serif text-2xl font-semibold text-espresso">
                    Section D — Partnership Interest
                  </h3>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-espresso block">
                      Interested Brands
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {data.brands.map((b) => {
                        const checked = interestedBrands.includes(b.name);
                        return (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() =>
                              toggleArrayField(
                                "interestedBrands",
                                interestedBrands,
                                b.name
                              )
                            }
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                              checked
                                ? "bg-espresso text-ivory border-espresso"
                                : "bg-ivory/70 text-espresso border-border-warm"
                            }`}
                          >
                            {b.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Type of Partnership *
                      </label>
                      <select
                        {...register("partnershipType")}
                        className="flex h-11 w-full rounded-xl border border-border-warm bg-white px-3.5 text-sm text-espresso focus:outline-none focus:ring-2 focus:ring-bronze/35"
                      >
                        <option>Reseller / Retail Seller</option>
                        <option>Individual / Social Reseller</option>
                        <option>Salon / Pharmacy Stockist</option>
                        <option>Regional Distributor</option>
                        <option>Wholesale Buyer</option>
                        <option>Online Marketplace Seller</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Interested Products (Optional)
                      </label>
                      <Input
                        {...register("interestedProducts")}
                        placeholder="e.g. Skincare serums, haircare, lip tints"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-espresso">
                      Additional Message
                    </label>
                    <Textarea
                      {...register("additionalMessage")}
                      placeholder="Share anything else about your sales experience, target region, or questions..."
                    />
                  </div>
                </div>

                {/* Section E — Consent */}
                <div className="space-y-3 border-t border-border-warm pt-7">
                  <h3 className="font-serif text-2xl font-semibold text-espresso">
                    Section E — Consent & Terms
                  </h3>

                  <label className="flex items-start gap-2.5 text-xs sm:text-sm text-espresso cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("acceptedSellerTerms")}
                      className="mt-1 accent-bronze"
                    />
                    <span>
                      I accept the{" "}
                      <Link
                        to="/seller-terms"
                        className="text-bronze underline"
                        target="_blank"
                      >
                        Seller Registration Terms
                      </Link>{" "}
                      and understand that approval is subject to review. *
                    </span>
                  </label>
                  {errors.acceptedSellerTerms && (
                    <p className="text-xs text-red-600">
                      {errors.acceptedSellerTerms.message}
                    </p>
                  )}

                  <label className="flex items-start gap-2.5 text-xs sm:text-sm text-espresso cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("acceptedPrivacyPolicy")}
                      className="mt-1 accent-bronze"
                    />
                    <span>
                      I accept the{" "}
                      <Link
                        to="/privacy-policy"
                        className="text-bronze underline"
                        target="_blank"
                      >
                        Privacy Policy
                      </Link>
                      . *
                    </span>
                  </label>
                  {errors.acceptedPrivacyPolicy && (
                    <p className="text-xs text-red-600">
                      {errors.acceptedPrivacyPolicy.message}
                    </p>
                  )}

                  <label className="flex items-start gap-2.5 text-xs sm:text-sm text-espresso cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("consentToContact")}
                      className="mt-1 accent-bronze"
                    />
                    <span>
                      I consent to be contacted by TD Vithani regarding my
                      seller application. *
                    </span>
                  </label>
                  {errors.consentToContact && (
                    <p className="text-xs text-red-600">
                      {errors.consentToContact.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex items-start gap-2.5 text-sm text-red-800">
                    <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <Button type="submit" size="lg" disabled={isSubmitting}>
                    <Send className="h-4 w-4" />
                    {isSubmitting
                      ? "Submitting Application..."
                      : "Submit Seller Application"}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
