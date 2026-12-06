import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertCircle,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Send,
  ShieldCheck,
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

const investorSchema = z.object({
  fullName: z.string().trim().min(2, "Name is required"),
  firmName: z.string().trim().min(2, "Firm or organization name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().optional(),
  enquiryFocus: z.string().min(2),
  message: z.string().trim().min(5, "Please include your enquiry details"),
});

type InvestorFormValues = z.infer<typeof investorSchema>;

export function InvestorSection() {
  const { data } = useSiteData();
  const [result, setResult] = React.useState<{
    referenceId: string;
    summary: string;
    mailtoHref: string;
    mode: "sheets" | "email_fallback";
  } | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);

  const form = useForm<InvestorFormValues>({
    resolver: zodResolver(investorSchema),
    defaultValues: {
      fullName: "",
      firmName: "",
      email: "",
      phone: "",
      enquiryFocus: "Venture Capital / Institutional Investment",
      message: "",
    },
  });

  const onSubmit = async (values: InvestorFormValues) => {
    setError(null);
    const referenceId = generateClientReference("TDV-INV");
    const summary = [
      `Reference: ${referenceId}`,
      `Enquiry Focus: ${values.enquiryFocus}`,
      `Name: ${values.fullName}`,
      `Firm / Organization: ${values.firmName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || "N/A"}`,
      `Message: ${values.message}`,
    ].join("\n");

    const mailtoHref = buildMailtoUrl(
      data.companySettings.contact.investorEmail,
      `[TD Vithani Investor Relations] ${referenceId} — ${values.firmName}`,
      summary
    );

    try {
      const sheetRes = await submitToGoogleSheet(
        data.companySettings.integrations?.googleSheetWebAppUrl,
        {
          formType: "investor_enquiry",
          referenceId,
          submittedAt: new Date().toISOString(),
          fullName: values.fullName,
          firmName: values.firmName,
          email: values.email,
          phone: values.phone || "",
          enquiryFocus: values.enquiryFocus,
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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <EditorialReveal>
          <div className="max-w-3xl space-y-4">
            <Badge variant="bronze">
              <Briefcase className="h-3.5 w-3.5" />
              Investor &amp; Corporate Relations
            </Badge>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso">
              Investor &amp; Strategic Corporate Enquiries
            </h1>
            <p className="text-base sm:text-lg text-taupe leading-relaxed">
              Dedicated communication channel for venture capital firms, angel
              investors, and strategic corporate partners evaluating{" "}
              {data.companySettings.company.name}.
            </p>
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <Card className="bg-ivory-dark/55 border-border-warm">
              <CardContent className="p-6 space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  Corporate &amp; Business Model Overview
                </h2>
                <div className="space-y-3 text-sm text-taupe">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-bronze font-semibold">
                      Parent Entity
                    </p>
                    <p className="text-espresso font-medium">
                      {data.companySettings.company.legalName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-bronze font-semibold">
                      Industries
                    </p>
                    <p className="text-espresso font-medium">
                      {data.companySettings.company.industries.join(" · ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-bronze font-semibold">
                      Architecture
                    </p>
                    <p className="text-espresso">
                      Multi-brand parent company combining direct digital
                      storefronts, external marketplace presence, and an open
                      seller/partner network.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-bronze font-semibold">
                      Investor Contact Desk
                    </p>
                    <p className="text-espresso font-medium">
                      {data.companySettings.contact.investorEmail}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="rounded-2xl border border-border-warm bg-white p-5 flex items-start gap-3 text-xs text-taupe">
              <ShieldCheck className="h-4 w-4 text-bronze mt-0.5 shrink-0" />
              <span>
                In accordance with TD Vithani governance policy, financial
                figures, valuation data, and operational metrics are shared
                directly after verification through the investor enquiry desk
                rather than published as unverified estimates.
              </span>
            </div>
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
                        ? "Investor Enquiry Submitted"
                        : "Investor Enquiry Prepared"}
                    </h3>
                    <p className="text-sm text-taupe">
                      {result.mode === "sheets"
                        ? "Thank you for reaching out. Your enquiry has been recorded for our corporate relations desk."
                        : `Send directly via email to ${data.companySettings.contact.investorEmail}, or copy the brief below.`}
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
                        Submit Another Enquiry
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso">
                      Request Company Profile or Meeting
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Full Name *
                        </label>
                        <Input
                          {...form.register("fullName")}
                          placeholder="Your name"
                        />
                        {form.formState.errors.fullName && (
                          <p className="text-xs text-red-600">
                            {form.formState.errors.fullName.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          VC Firm / Organization *
                        </label>
                        <Input
                          {...form.register("firmName")}
                          placeholder="Fund or organization name"
                        />
                        {form.formState.errors.firmName && (
                          <p className="text-xs text-red-600">
                            {form.formState.errors.firmName.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Work Email *
                        </label>
                        <Input
                          type="email"
                          {...form.register("email")}
                          placeholder="name@firm.com"
                        />
                        {form.formState.errors.email && (
                          <p className="text-xs text-red-600">
                            {form.formState.errors.email.message}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-espresso">
                          Phone (Optional)
                        </label>
                        <Input
                          {...form.register("phone")}
                          placeholder="Direct number"
                        />
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-xs font-semibold text-espresso">
                          Enquiry Focus *
                        </label>
                        <select
                          {...form.register("enquiryFocus")}
                          className="flex w-full rounded-xl border border-border-warm bg-white px-3.5 py-2.5 text-sm leading-6 text-espresso"
                        >
                          <option>
                            Venture Capital / Institutional Investment
                          </option>
                          <option>Angel Investment</option>
                          <option>Strategic Corporate Partnership</option>
                          <option>Company Profile &amp; Fact Sheet Request</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-espresso">
                        Message *
                      </label>
                      <Textarea
                        {...form.register("message")}
                        placeholder="Share your investment focus or request..."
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
                        : "Submit Investor Enquiry"}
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
