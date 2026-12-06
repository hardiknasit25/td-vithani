import { Link } from "react-router-dom";
import { ArrowUpRight, Lock, Sparkles } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { data } = useSiteData();
  const { companySettings, marketplaces } = data;

  return (
    <footer className="bg-espresso text-ivory border-t border-ivory/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Corporate Identity */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 w-fit">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory/10 text-champagne">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold text-ivory leading-none">
                  {companySettings.company.name}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/60 mt-1">
                  Beauty · Cosmetics · Skincare · Personal Care
                </p>
              </div>
            </Link>
            <p className="text-xs font-medium tracking-wide text-champagne">
              {companySettings.company.positioning}
            </p>
            <p className="text-sm leading-relaxed text-ivory/70">
              {companySettings.company.description}
            </p>
            <p className="text-xs text-ivory/55">
              Note: This corporate website provides brand, product, and
              partnership information. Product orders take place exclusively on
              our official shopping website and authorized marketplaces.
            </p>
          </div>

          {/* Company Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Company & Portfolio
            </p>
            <ul className="space-y-2 text-sm text-ivory/75">
              <li>
                <Link to="/about-us" className="hover:text-ivory transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-ivory transition-colors">
                  Our Brands
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-ivory transition-colors">
                  Our Products
                </Link>
              </li>
              <li>
                <Link
                  to="/market-presence"
                  className="hover:text-ivory transition-colors"
                >
                  Market Presence
                </Link>
              </li>
              <li>
                <Link
                  to="/investor-relations"
                  className="hover:text-ivory transition-colors"
                >
                  Investor & Corporate Relations
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-ivory transition-colors">
                  News & Updates
                </Link>
              </li>
            </ul>
          </div>

          {/* Seller & Legal */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Network & Legal
            </p>
            <ul className="space-y-2 text-sm text-ivory/75">
              <li>
                <Link
                  to="/become-a-seller"
                  className="hover:text-ivory transition-colors"
                >
                  Become a Seller
                </Link>
              </li>
              <li>
                <Link
                  to="/business-partnerships"
                  className="hover:text-ivory transition-colors"
                >
                  Business Partnerships
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-ivory transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/seller-terms"
                  className="hover:text-ivory transition-colors"
                >
                  Seller Terms
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-ivory transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="hover:text-ivory transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/cookie-policy"
                  className="hover:text-ivory transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketplaces & Admin */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-champagne">
              Where to Buy
            </p>
            <div className="flex flex-wrap gap-2">
              {marketplaces.map((mkt) => (
                <a
                  key={mkt.id}
                  href={mkt.baseUrl || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-ivory/15 bg-white/[0.04] px-3 py-1.5 text-xs text-ivory/80 hover:border-champagne/50 hover:text-ivory transition-colors"
                >
                  {mkt.name}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>

            <div className="pt-4">
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 text-xs text-ivory/55 hover:text-champagne transition-colors"
              >
                <Lock className="h-3 w-3" />
                Admin Portal
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory/50">
          <p>
            © {CURRENT_YEAR} {companySettings.company.name}. All rights reserved.
          </p>
          <p>{companySettings.company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
