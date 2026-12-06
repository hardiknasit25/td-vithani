import { motion } from "framer-motion";
import { Compass, Eye, HeartHandshake, ShieldCheck, Sparkles, Target } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Product Integrity",
    description:
      "Developing reliable, thoughtfully formulated beauty, skincare, and personal care products with clear product information.",
  },
  {
    icon: HeartHandshake,
    title: "Shared Growth",
    description:
      "Creating accessible business opportunities for individuals, retail stores, salons, pharmacies, and online sellers.",
  },
  {
    icon: Compass,
    title: "Brand Discipline",
    description:
      "Building focused consumer brands with distinct identities while operating under unified corporate governance.",
  },
  {
    icon: Sparkles,
    title: "Long-Term Vision",
    description:
      "Scaling responsibly across digital marketplaces, official storefronts, and offline retail channels.",
  },
];

export function AboutSection({ compact = false }: { compact?: boolean }) {
  const { data } = useSiteData();
  const { companySettings } = data;

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Intro Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="group relative overflow-hidden rounded-[2rem] border border-border-warm bg-ivory-dark p-2.5 shadow-lg">
                <div className="overflow-hidden rounded-[1.5rem] aspect-[4/4.5]">
                  <img
                    src="/images/formulation-craft.jpg"
                    alt="TD Vithani product development and formulation craft"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <EditorialReveal>
              <Badge variant="bronze">About {companySettings.company.name}</Badge>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-espresso leading-tight">
                Driven by Vision. Built on Trust. Focused on Growth.
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <p className="text-base leading-relaxed text-taupe">
                {companySettings.company.description}
              </p>
              <p className="mt-3 text-base leading-relaxed text-taupe">
                As a parent company, TD Vithani structures its brand portfolio,
                product lines, and seller network so consumers can purchase
                seamlessly via official shopping websites and external
                marketplaces while partners collaborate directly with our
                corporate team.
              </p>
            </EditorialReveal>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <Card className="bg-ivory-dark/50 border-border-warm">
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-bronze text-xs font-semibold uppercase tracking-wider">
                    <Target className="h-4 w-4" />
                    Our Mission
                  </div>
                  <p className="text-sm text-espresso leading-relaxed">
                    To craft dependable beauty, cosmetic, skincare, and personal
                    care products while empowering a broad network of independent
                    sellers and retail partners.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-ivory-dark/50 border-border-warm">
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-bronze text-xs font-semibold uppercase tracking-wider">
                    <Eye className="h-4 w-4" />
                    Our Vision
                  </div>
                  <p className="text-sm text-espresso leading-relaxed">
                    To establish TD Vithani as a trusted multi-brand consumer
                    products house recognized for quality, transparency, and
                    sustainable partnership growth.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Core Values & Business Approach (shown in full on About Us or compact preview) */}
        {!compact && (
          <>
            <div className="space-y-8">
              <EditorialReveal>
                <div className="max-w-2xl">
                  <Badge variant="outline">Core Values & Quality Commitment</Badge>
                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
                    Our Business Approach
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-taupe">
                    Every brand inside the TD Vithani portfolio follows clear
                    operational principles focused on product quality and partner
                    support.
                  </p>
                </div>
              </EditorialReveal>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {coreValues.map((val, idx) => {
                  const Icon = val.icon;
                  return (
                    <motion.div
                      key={val.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                    >
                      <Card className="h-full bg-white/85 border-border-warm">
                        <CardContent className="p-6 space-y-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ivory-dark text-bronze">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h4 className="font-serif text-xl font-semibold text-espresso">
                            {val.title}
                          </h4>
                          <p className="text-sm leading-relaxed text-taupe">
                            {val.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Editable Corporate Fact Strip */}
            <Card className="bg-white/90 border-border-warm">
              <CardContent className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze mb-5">
                  Corporate Information (Configurable via src/config/company.ts)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div>
                    <p className="text-xs text-taupe">Parent Company</p>
                    <p className="mt-1 text-sm font-semibold text-espresso">
                      {companySettings.company.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-taupe">Legal Entity</p>
                    <p className="mt-1 text-sm font-semibold text-espresso">
                      {companySettings.company.legalName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-taupe">Core Industries</p>
                    <p className="mt-1 text-sm font-semibold text-espresso">
                      {companySettings.company.industries.join(", ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-taupe">Headquarters</p>
                    <p className="mt-1 text-sm font-semibold text-espresso">
                      {companySettings.company.headquarters}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </section>
  );
}
