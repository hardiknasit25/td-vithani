import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Handshake,
  Send,
} from "lucide-react";
import { PARTNER_TYPES } from "@/config/company";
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

const partnerSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  companyName: z.string().trim().min(2, "Company name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().optional(),
  partnerType: z.string().min(2),
  cityRegion: z.string().trim().optional(),
  message: z.string().trim().min(5, "Please share brief details"),
});

type PartnerFormValues = z.infer<typeof partnerSchema>;

export function PartnerSection() {
  const { data } = useSiteData();
  const [result, setResult] = React.useState<{
    referenceId: string;
    summary: string;
    mailtoHref: string;
    mode: "sheets" | "email_fallback";
  } | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);

  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      partnerType: "Distributor",
      cityRegion: "",
      message: "",
    },
  });

  const onSubmit = async (values: PartnerFormValues) => {
    setError(null);
    const referenceId = generateClientReference("TDV-BIZ");
    const summary = [
      `Reference: ${referenceId}`,
      `Partnership Category: ${values.partnerType}`,
      `Name: ${values.fullName}`,
      `Company: ${values.companyName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || "N/A"}`,
      `Region: ${values.cityRegion || "N/A"}`,
      `Message: ${values.message}`,
    ].join("\n");

    const mailtoHref = buildMailtoUrl(
      data.companySettings.contact.partnershipEmail,
      `[TD Vithani Partnership] ${referenceId} — ${values.companyName}`,
      summary
    );

    try {
      const sheetRes = await submitToGoogleSheet(
        data.companySettings.integrations?.googleSheetWebAppUrl,
        {
          formType: "business_partnership",
          referenceId,
          submittedAt: new Date().toISOString(),
          fullName: values.fullName,
          companyName: values.companyName,
          email: values.email,
          phone: values.phone || "",
          partnerType: values.partnerType,
          cityRegion: values.cityRegion || "",
          message: values.message,
        }
      );

      setResult({ referenceId, summary, mailtoHref, mode: sheetRes.mode });
      form.reset();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <EditorialReveal>
          <div className="max-w-3xl space-y-4">
            <Badge variant="bronze">
              <Handshake className="h-3.5 w-3.5" />
              Wholesale, Distribution &amp; Corporate Alliances
            </Badge>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso leading-tight">
              Business Partnerships
            </h1>
            <p className="text-base sm:text-lg text-taupe leading-relaxed">
              Separate from open individual seller registration, this channel is
              for regional distributors, wholesale partners, retail chains,
              corporate buyers, and strategic alliances seeking commercial
              collaboration with TD Vithani.
            </p>
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            {PARTNER_TYPES.map((pt, idx) => (
              <Card key={pt.title} className="bg-ivory-dark/55 border-border-warm">
                <CardContent className="p-6 space-y-1.5">
                  <span className="text-xs font-mono text-bronze">
                    0{idx + 1}
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-espresso">
                    {pt.title}
                  </h2>
                  <p className="text-sm text-taupe leading-relaxed">
                    {pt.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-7">
            <Card className="bg-white border-border-warm shadow-md">
              <CardContent className="p-6 sm:p-9">
                {result ? (
                  <div className="py-6 space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <Badge variant="bronze">Reference: {result.referenceId}</Badge>
                    <h3 className="font-serif text-2xl font-semibold text-espresso">
                      {result.mode === "sheets"
                        ? "Partnership Enquiry Submitted"
                        : "Partnership Enquiry Prepared"}
                    </h3>
                    <p className="text-sm text-taupe">
                      {result.mode === "sheets"
                        ? "Your partnership enquiry has been recorded and forwarded to our business team."
                        : `Send this directly via email to ${data.companySettings.contact.partnershipEmail}, or copy the brief below.`}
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
                      <Button variant="outline" onClick={handleCopy}>
                        {copied ? (
                          <Check className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                        {copied ? "Copied" : "Copy Brief"}
                      </Button>
                      <Button variant="ghost" onClick={() => setResult(null)}>
                        Send Another Enquiry
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso">
                      Distribution &amp; Wholesale Enquiry Form
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Full Name *
                        </label>
                        <Input
                          {...form.register("fullName")}
                          placeholder="Contact person name"
                        />
                        {form.formState.errors.fullName && (
                          <p className="text-xs text-red-600">
                            {form.formState.errors.fullName.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Company / Organization Name *
                        </label>
                        <Input
                          {...form.register("companyName")}
                          placeholder="Registered business name"
                        />
                        {form.formState.errors.companyName && (
                          <p className="text-xs text-red-600">
                            {form.formState.errors.companyName.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Business Email *
                        </label>
                        <Input
                          type="email"
                          {...form.register("email")}
                          placeholder="partner@company.com"
                        />
                        {form.formState.errors.email && (
                          <p className="text-xs text-red-600">
                            {form.formState.errors.email.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Phone / WhatsApp
                        </label>
                        <Input
                          {...form.register("phone")}
                          placeholder="Contact number"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Partnership Category *
                        </label>
                        <select
                          {...form.register("partnerType")}
                          className="flex w-full rounded-xl border border-border-warm bg-white px-3.5 py-2.5 text-sm leading-6 text-espresso"
                        >
                          <option>Distributor</option>
                          <option>Wholesale Partner</option>
                          <option>Retail Chain</option>
                          <option>Corporate Buyer</option>
                          <option>Marketplace Partner</option>
                          <option>Strategic Collaboration</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          City / Operating Region
                        </label>
                        <Input
                          {...form.register("cityRegion")}
                          placeholder="City, state, or territory"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Partnership Proposal / Enquiry Details *
                      </label>
                      <Textarea
                        {...form.register("message")}
                        placeholder="Describe your distribution network, retail footprint, or commercial enquiry..."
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
                        ? "Submitting..."
                        : "Submit Partnership Enquiry"}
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
