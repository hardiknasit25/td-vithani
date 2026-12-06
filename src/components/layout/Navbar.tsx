import * as React from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MAIN_NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about-us" },
  { label: "Our Brands", to: "/brands" },
  { label: "Our Products", to: "/products" },
  { label: "Market Presence", to: "/market-presence" },
  { label: "Become a Seller", to: "/become-a-seller" },
  { label: "Business Partnerships", to: "/business-partnerships" },
  { label: "Contact Us", to: "/contact-us" },
];

export function Navbar() {
  const { data } = useSiteData();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  React.useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled ? "py-2.5" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between gap-4 rounded-full px-4 sm:px-5 py-2.5 transition-all duration-300",
            scrolled
              ? "border border-border-warm/90 bg-ivory/90 backdrop-blur-md shadow-[0_10px_30px_-14px_rgba(30,24,21,0.12)]"
              : "border border-border-warm/40 bg-ivory/75 backdrop-blur-sm"
          )}
        >
          {/* Corporate Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-ivory transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="h-4 w-4 text-champagne" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-espresso">
                {data.companySettings.company.name}
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-taupe">
                Corporate & Brands
              </span>
            </div>
          </Link>

          {/* Desktop 8-Item Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-5"
          >
            {MAIN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "whitespace-nowrap text-[13px] font-medium transition-colors py-1 relative",
                    isActive
                      ? "text-espresso font-semibold after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-bronze"
                      : "text-taupe hover:text-espresso"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Compact CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="default"
              size="sm"
              asChild
              className="hidden sm:inline-flex rounded-full text-xs px-4"
            >
              <Link to="/become-a-seller">
                Register as Seller
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden flex h-9 w-9 items-center justify-center rounded-full border border-border-warm bg-white/90 text-espresso cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-3xl border border-border-warm bg-ivory/98 p-5 shadow-xl backdrop-blur-lg xl:hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {MAIN_NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-espresso text-ivory"
                          : "text-espresso hover:bg-ivory-dark"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5 border-t border-border-warm pt-4">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/investor-relations">Investor Relations</Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/news">News & Updates</Link>
                </Button>
                <Button variant="bronze" size="sm" asChild className="ml-auto">
                  <Link to="/become-a-seller">
                    Register as Seller
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
