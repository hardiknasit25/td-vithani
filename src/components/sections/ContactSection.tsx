import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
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

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().optional(),
  category: z.string().min(2),
  organization: z.string().trim().optional(),
  message: z.string().trim().min(5, "Please enter a message"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const CONTACT_CATEGORIES = [
  "General Enquiry",
  "Seller Registration",
  "Distribution & Wholesale",
  "Business Partnership",
  "Investor Relations",
  "Other",
] as const;

export function ContactSection() {
  const { data } = useSiteData();
  const { contact } = data.companySettings;
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<{
    referenceId: string;
    targetEmail: string;
    summary: string;
    mailtoHref: string;
    mode: "sheets" | "email_fallback";
  } | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      category: "General Enquiry",
      organization: "",
      message: "",
    },
  });

  const copyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const resolveRecipient = (category: string) => {
    if (category === "Seller Registration") return contact.sellerEmail;
    if (
      category === "Distribution & Wholesale" ||
      category === "Business Partnership"
    ) {
      return contact.partnershipEmail;
    }
    if (category === "Investor Relations") return contact.investorEmail;
    return contact.generalEmail;
  };

  const onSubmit = async (values: ContactFormValues) => {
    setError(null);
    const referenceId = generateClientReference("TDV-CON");
    const targetEmail = resolveRecipient(values.category);
    const summary = [
      `Reference: ${referenceId}`,
      `Enquiry Category: ${values.category}`,
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || "N/A"}`,
      `Organization: ${values.organization || "N/A"}`,
      `Message: ${values.message}`,
    ].join("\n");

    const mailtoHref = buildMailtoUrl(
      targetEmail,
      `[TD Vithani Contact] ${values.category} — ${referenceId}`,
      summary
    );

    try {
      const sheetRes = await submitToGoogleSheet(
        data.companySettings.integrations?.googleSheetWebAppUrl,
        {
          formType: "contact_enquiry",
          referenceId,
          submittedAt: new Date().toISOString(),
          fullName: values.fullName,
          email: values.email,
          phone: values.phone || "",
          category: values.category,
          organization: values.organization || "",
          message: values.message,
        }
      );

      setResult({
        referenceId,
        targetEmail,
        summary,
        mailtoHref,
        mode: sheetRes.mode,
      });
      form.reset();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <EditorialReveal>
          <div className="max-w-2xl">
            <Badge variant="bronze" className="mb-3">
              Corporate Communications
            </Badge>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso">
              Contact Us
            </h1>
            <p className="mt-3 text-base text-taupe leading-relaxed">
              Reach the right TD Vithani desk for general enquiries, seller
              support, distribution partnerships, or investor relations.
            </p>
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Directory */}
          <div className="lg:col-span-5 space-y-5">
            <Card className="bg-white/90 border-border-warm">
              <CardContent className="p-6 space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  Corporate Email Desks
                </h2>
                {[
                  {
                    key: "general",
                    label: "General Enquiries",
                    email: contact.generalEmail,
                  },
                  {
                    key: "seller",
                    label: "Seller Registration Desk",
                    email: contact.sellerEmail,
                  },
                  {
                    key: "partnership",
                    label: "Business Partnerships",
                    email: contact.partnershipEmail,
                  },
                  {
                    key: "investor",
                    label: "Investor Relations",
                    email: contact.investorEmail,
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border-warm bg-ivory/60 p-3.5"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-taupe">
                        {item.label}
                      </p>
                      <a
                        href={`mailto:${item.email}`}
                        className="text-sm font-semibold text-espresso hover:text-bronze truncate block"
                      >
                        {item.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(item.email, item.key)}
                      className="h-8 w-8 rounded-lg border border-border-warm bg-white flex items-center justify-center text-taupe hover:text-espresso cursor-pointer shrink-0"
                      title="Copy email"
                    >
                      {copiedKey === item.key ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-ivory-dark/55 border-border-warm">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-bronze mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-taupe">Phone</p>
                    <p className="text-sm font-semibold text-espresso">
                      {contact.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-bronze mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-taupe">Address</p>
                    <p className="text-sm text-espresso">{contact.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-bronze mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-taupe">Operating Hours</p>
                    <p className="text-sm text-espresso">
                      {contact.operatingHours}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <Card className="bg-white border-border-warm shadow-md">
              <CardContent className="p-6 sm:p-9">
                {result ? (
                  <div className="py-6 space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <Badge variant="bronze">
                      Reference: {result.referenceId}
                    </Badge>
                    <h3 className="font-serif text-2xl font-semibold text-espresso">
                      {result.mode === "sheets"
                        ? "Message Submitted"
                        : "Message Prepared"}
                    </h3>
                    <p className="text-sm text-taupe">
                      {result.mode === "sheets"
                        ? "Thank you for contacting TD Vithani. Your enquiry has been recorded."
                        : `Send directly via email to ${result.targetEmail}, or copy your message below.`}
                    </p>
                    <pre className="rounded-2xl border border-border-warm bg-ivory p-4 text-xs text-espresso whitespace-pre-wrap font-sans leading-relaxed">
                      {result.summary}
                    </pre>
                    <div className="flex flex-wrap gap-3">
                      <Button asChild>
                        <a href={result.mailtoHref}>
                          <Send className="h-4 w-4" />
                          Send via Email App
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => copyText(result.summary, "summary")}
                      >
                        {copiedKey === "summary" ? (
                          <Check className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                        {copiedKey === "summary" ? "Copied" : "Copy Message"}
                      </Button>
                      <Button variant="ghost" onClick={() => setResult(null)}>
                        Send Another Message
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <div className="flex items-center gap-2 text-bronze text-xs font-semibold uppercase tracking-wider">
                      <Mail className="h-4 w-4" />
                      Send an Enquiry
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso">
                      How Can We Help?
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Full Name *
                        </label>
                        <Input
                          {...form.register("fullName")}
                          placeholder="Your full name"
                        />
                        {form.formState.errors.fullName && (
                          <p className="text-xs text-red-600">
                            {form.formState.errors.fullName.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Email Address *
                        </label>
                        <Input
                          type="email"
                          {...form.register("email")}
                          placeholder="you@example.com"
                        />
                        {form.formState.errors.email && (
                          <p className="text-xs text-red-600">
                            {form.formState.errors.email.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Enquiry Category *
                        </label>
                        <select
                          {...form.register("category")}
                          className="flex w-full rounded-xl border border-border-warm bg-white px-3.5 py-2.5 text-sm leading-6 text-espresso"
                        >
                          {CONTACT_CATEGORIES.map((cat) => (
                            <option key={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Phone / WhatsApp
                        </label>
                        <Input
                          {...form.register("phone")}
                          placeholder="Optional"
                        />
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-xs font-semibold text-espresso">
                          Company / Organization (Optional)
                        </label>
                        <Input
                          {...form.register("organization")}
                          placeholder="Company or store name"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Message *
                      </label>
                      <Textarea
                        {...form.register("message")}
                        placeholder="Write your message here..."
                      />
                      {form.formState.errors.message && (
                        <p className="text-xs text-red-600">
                          {form.formState.errors.message.message}
                        </p>
                      )}
                    </div>

                    {error && (
                      <div className="rounded-xl border border-red-200 bg-red-50 p-3 flex items-center gap-2 text-xs text-red-800">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={form.formState.isSubmitting}
                    >
                      <Send className="h-4 w-4" />
                      {form.formState.isSubmitting
                        ? "Sending..."
                        : "Send Message"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
