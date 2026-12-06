import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Layers } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";

export function BrandsSection({
  limit,
  asPage = false,
}: {
  limit?: number;
  asPage?: boolean;
}) {
  const { data } = useSiteData();
  const visibleBrands = limit ? data.brands.slice(0, limit) : data.brands;
  const HeadingTag = asPage ? "h1" : "h2";

  return (
    <section className="py-16 sm:py-24 bg-ivory-dark/55 border-y border-border-warm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <Badge variant="bronze" className="mb-3">
                <Layers className="h-3.5 w-3.5" />
                Multi-Brand Architecture
              </Badge>
              <HeadingTag className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-espresso">
                Our Brand Portfolio
              </HeadingTag>
              <p className="mt-3 text-sm sm:text-base text-taupe leading-relaxed">
                TD Vithani owns and develops consumer product brands across
                skincare, cosmetics, haircare, and personal care—built to expand
                as new verticals launch.
              </p>
            </div>

            {limit && (
              <Button variant="outline" asChild>
                <Link to="/brands">
                  View All Brands
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleBrands.map((brand, idx) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="h-full overflow-hidden flex flex-col justify-between bg-white border-border-warm hover:border-bronze/50 transition-all">
                <div>
                  <div className="relative h-52 overflow-hidden bg-ivory-dark">
                    <img
                      src={brand.heroImageUrl || "/images/hero-editorial.jpg"}
                      alt={brand.name}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-espresso text-champagne font-serif text-sm font-semibold shadow-md">
                        {brand.logoText}
                      </span>
                      <Badge
                        variant={brand.status === "active" ? "default" : "bronze"}
                        className="capitalize"
                      >
                        {brand.status}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6 space-y-3">
                    <h3 className="font-serif text-2xl font-semibold text-espresso">
                      {brand.name}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-wider text-bronze">
                      {brand.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-taupe">
                      {brand.story}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {brand.categories.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-md bg-ivory-dark px-2.5 py-1 text-[11px] font-medium text-espresso"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-border-warm flex items-center justify-between gap-2">
                  <Button size="sm" variant="default" asChild>
                    <Link to={`/brands/${brand.slug}`}>
                      Explore Brand
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>

                  {brand.officialWebsiteUrl && (
                    <Button size="sm" variant="ghost" asChild>
                      <a
                        href={brand.officialWebsiteUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Official Store
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Button>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
