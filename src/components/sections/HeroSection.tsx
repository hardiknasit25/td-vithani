import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Compass, Layers, Store } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  EditorialReveal,
  ParallaxFrame,
} from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  const { data } = useSiteData();
  const { companySettings } = data;

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 editorial-grain">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[500px] w-[500px] rounded-full bg-champagne/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[380px] w-[380px] rounded-full bg-bronze/10 blur-[110px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Content */}
          <div className="lg:col-span-6 space-y-6">
            <EditorialReveal delay={0.04}>
              <Badge variant="bronze" className="px-3.5 py-1.5 text-xs">
                <Building2 className="h-3.5 w-3.5" />
                {companySettings.company.name} · Corporate & Brand House
              </Badge>
            </EditorialReveal>

            <EditorialReveal delay={0.12}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.06] tracking-tight text-espresso">
                Building Brands. Creating Value. Growing Together.
              </h1>
            </EditorialReveal>

            <EditorialReveal delay={0.2}>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-taupe">
                {companySettings.company.description}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.28}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Button size="lg" variant="default" asChild>
                  <Link to="/brands">
                    Explore Our Brands
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                <Button size="lg" variant="bronze" asChild>
                  <Link to="/become-a-seller">
                    <Store className="h-4 w-4" />
                    Become a Seller
                  </Link>
                </Button>

                <Button size="lg" variant="outline" asChild>
                  <Link to="/about-us">About Our Company</Link>
                </Button>
              </div>
            </EditorialReveal>

            {/* Honest Positioning Strip (no invented metrics) */}
            <EditorialReveal delay={0.35}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-border-warm pt-6">
                <div className="flex items-start gap-2.5">
                  <Layers className="h-4 w-4 text-bronze mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-espresso">
                      Multi-Brand Parent
                    </p>
                    <p className="text-xs text-taupe">
                      Beauty, Cosmetics & Personal Care
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Compass className="h-4 w-4 text-bronze mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-espresso">
                      External Commerce
                    </p>
                    <p className="text-xs text-taupe">
                      Official store & marketplaces
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Store className="h-4 w-4 text-bronze mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-espresso">
                      Open Seller Network
                    </p>
                    <p className="text-xs text-taupe">
                      Individuals & businesses welcome
                    </p>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Photography Frame */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative aspect-[4/4.2] sm:aspect-[16/13] lg:aspect-[4/4.3] rounded-[2rem] border border-border-warm/90 bg-ivory-dark p-2.5 shadow-[0_28px_70px_-24px_rgba(30,24,21,0.22)]">
                <ParallaxFrame
                  offset={18}
                  className="h-full w-full rounded-[1.5rem]"
                >
                  <img
                    src="/images/hero-editorial.jpg"
                    alt="TD Vithani beauty, skincare, and personal care portfolio"
                    className="h-full w-full object-cover"
                  />
                </ParallaxFrame>
              </div>

              <motion.div
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="hidden sm:flex items-center gap-3.5 absolute -left-6 bottom-10 rounded-2xl border border-white/60 bg-ivory/94 backdrop-blur-md px-4 py-3.5 shadow-xl"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-espresso text-champagne font-serif text-base font-semibold">
                  TDV
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                    Core Positioning
                  </p>
                  <p className="text-sm font-medium text-espresso">
                    {companySettings.company.positioning}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
