import { Link } from "react-router-dom";
import { useSiteData } from "@/context/SiteDataContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function LegalShell({
  title,
  badge,
  children,
}: {
  title: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <Badge variant="outline">{badge}</Badge>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso">
          {title}
        </h1>
        <div className="space-y-5 text-sm sm:text-base text-taupe leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  );
}

export function PrivacyPolicyPage() {
  const { data } = useSiteData();
  const company = data.companySettings.company.name;

  return (
    <LegalShell title="Privacy Policy" badge="Legal & Data Governance">
      <p>
        {company} respects your privacy and handles personal and business
        information submitted through seller applications, partnership
        enquiries, investor enquiries, and contact forms strictly for evaluation
        and communication purposes.
      </p>
      <p>
        Information collected in registration and enquiry forms (such as your
        name, email, phone number, city/state, and optional business details) is
        used solely by authorized administrators to review requests and contact
        applicants.
      </p>
      <p>
        For privacy requests or data updates, contact{" "}
        <span className="font-medium text-espresso">
          {data.companySettings.contact.generalEmail}
        </span>
        .
      </p>
    </LegalShell>
  );
}

export function TermsAndConditionsPage() {
  const { data } = useSiteData();
  const company = data.companySettings.company.name;

  return (
    <LegalShell title="Terms & Conditions" badge="Corporate Website Terms">
      <p>
        This website is operated by {company} as a corporate portfolio, brand
        showcase, product information directory, and seller/partnership enquiry
        portal.
      </p>
      <p>
        No orders, payments, or consumer purchases are processed on this
        website. External links to official shopping storefronts or third-party
        marketplaces are governed by the respective terms of those platforms.
      </p>
      <p>
        All brand names, product information, and editorial imagery displayed
        herein remain the property of {company} and its portfolio brands.
      </p>
    </LegalShell>
  );
}

export function SellerTermsPage() {
  const { data } = useSiteData();
  const company = data.companySettings.company.name;

  return (
    <LegalShell
      title="Seller Registration Terms"
      badge="Seller Program Guidelines"
    >
      <p>
        Applying through the {company} Seller Registration form is open to
        interested individuals and businesses. Submitting an application does
        not automatically confer authorized seller, distributor, or reseller
        status.
      </p>
      <p>
        Every application enters a review workflow (`pending`) and is evaluated
        by {company} administrators. No fixed profit margins, guaranteed sales,
        territorial exclusivity, or stock allocations are promised unless
        separately executed in writing following formal approval.
      </p>
      <p>
        Only applicants explicitly approved by {company} may represent
        themselves as authorized sellers of {company} brands.
      </p>
    </LegalShell>
  );
}

export function CookiePolicyPage() {
  return (
    <LegalShell title="Cookie Policy" badge="Cookies & Sessions">
      <p>
        This website uses strictly necessary session cookies for administrative
        authentication on protected `/admin` routes and avoids unnecessary
        third-party advertising trackers.
      </p>
    </LegalShell>
  );
}

export function NotFoundPage() {
  return (
    <section className="py-24 sm:py-32 text-center px-4">
      <div className="mx-auto max-w-xl space-y-5">
        <Badge variant="bronze">404</Badge>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-taupe">
          The page you are looking for has moved or does not exist. Return to
          our corporate home or explore our brands.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Button asChild>
            <Link to="/">Back to Home</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/become-a-seller">Become a Seller</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
