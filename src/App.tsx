import * as React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { SiteDataProvider } from "@/context/SiteDataContext";
import { PageLayout } from "@/components/layout/PageLayout";
import { HomePage } from "@/routes/HomePage";
import { AboutSection } from "@/components/sections/AboutSection";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { BrandDetailPage } from "@/routes/BrandDetailPage";
import { ProductsRoutePage } from "@/routes/ProductsRoutePage";
import { MarketPresenceSection } from "@/components/sections/MarketPresenceSection";
import { SellerRegistrationSection } from "@/components/sections/SellerRegistrationSection";
import { PartnerSection } from "@/components/sections/PartnerSection";
import { InvestorSection } from "@/components/sections/InvestorSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { NewsDetailPage } from "@/routes/NewsDetailPage";
import { ContactSection } from "@/components/sections/ContactSection";
import { AdminDashboardPage } from "@/routes/AdminDashboardPage";
import {
  CookiePolicyPage,
  NotFoundPage,
  PrivacyPolicyPage,
  SellerTermsPage,
  TermsAndConditionsPage,
} from "@/routes/LegalPages";

export function App() {
  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SiteDataProvider>
        <BrowserRouter>
          <PageLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about-us" element={<AboutSection />} />
              <Route path="/brands" element={<BrandsSection asPage />} />
              <Route path="/brands/:brandSlug" element={<BrandDetailPage />} />
              <Route path="/products" element={<ProductsRoutePage />} />
              <Route path="/products/:slug" element={<ProductsRoutePage />} />
              <Route
                path="/market-presence"
                element={<MarketPresenceSection />}
              />
              <Route
                path="/become-a-seller"
                element={<SellerRegistrationSection />}
              />
              <Route
                path="/business-partnerships"
                element={<PartnerSection />}
              />
              <Route
                path="/investor-relations"
                element={<InvestorSection />}
              />
              <Route path="/news" element={<NewsSection />} />
              <Route path="/news/:articleSlug" element={<NewsDetailPage />} />
              <Route path="/contact-us" element={<ContactSection />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route
                path="/terms-and-conditions"
                element={<TermsAndConditionsPage />}
              />
              <Route path="/seller-terms" element={<SellerTermsPage />} />
              <Route path="/cookie-policy" element={<CookiePolicyPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="/admin/sellers" element={<AdminDashboardPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageLayout>
        </BrowserRouter>
      </SiteDataProvider>
    </MotionConfig>
  );
}

export default App;
