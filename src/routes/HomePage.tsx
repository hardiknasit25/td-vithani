import { Link } from "react-router-dom";
import { ArrowRight, Handshake, ShieldCheck } from "lucide-react";
import { LuxuryMarquee } from "@/components/motion/MotionPrimitives";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { MarketPresenceSection } from "@/components/sections/MarketPresenceSection";
import { SellerRegistrationSection } from "@/components/sections/SellerRegistrationSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const marqueeItems = [
  "One Company · Multiple Brands · Endless Opportunities",
  "Beauty & Cosmetics",
  "Skincare & Personal Care",
  "Open Seller Network",
  "Official Store & Marketplaces",
  "Business Partnerships",
];

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <LuxuryMarquee items={marqueeItems} />
      <AboutSection compact />
      <BrandsSection limit={3} />
      <ProductsSection featuredOnly showFilters={false} />
      <MarketPresenceSection />

      {/* Why Choose TD Vithani & Business Partnership CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-ivory-dark/60 border-border-warm">
            <CardContent className="p-8 space-y-4">
              <Badge variant="bronze">
                <ShieldCheck className="h-3.5 w-3.5" />
                Why Choose TD Vithani
              </Badge>
              <h2 className="font-serif text-3xl font-semibold text-espresso">
                Corporate Clarity, Brand Focus & Long-Term Support
              </h2>
              <p className="text-sm sm:text-base text-taupe leading-relaxed">
                We separate consumer shopping onto dedicated storefronts while
                keeping this corporate platform focused on brand transparency,
                product specifications, and seller & business relationships.
              </p>
              <Button variant="outline" asChild>
                <Link to="/about-us">
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white border-border-warm">
            <CardContent className="p-8 space-y-4">
              <Badge variant="outline">
                <Handshake className="h-3.5 w-3.5 text-bronze" />
                For Distributors & Retail Chains
              </Badge>
              <h2 className="font-serif text-3xl font-semibold text-espresso">
                Explore Wholesale & Distribution Partnerships
              </h2>
              <p className="text-sm sm:text-base text-taupe leading-relaxed">
                Representing a regional distributor, wholesale business, retail
                chain, or corporate buyer? Connect directly through our Business
                Partnerships desk.
              </p>
              <Button variant="default" asChild>
                <Link to="/business-partnerships">
                  Business Partnerships
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <SellerRegistrationSection compactCtaOnly />
      <NewsSection limit={3} />
    </div>
  );
}
