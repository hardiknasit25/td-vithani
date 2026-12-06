import { motion } from "framer-motion";
import { ArrowUpRight, Building, Globe, ShoppingBag } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";

export function MarketPresenceSection() {
  const { data } = useSiteData();
  const officialStores = data.marketplaces.filter(
    (m) => m.ownershipType === "official_store"
  );
  const externalMarketplaces = data.marketplaces.filter(
    (m) => m.ownershipType !== "official_store"
  );

  return (
    <section className="py-16 sm:py-24 bg-ivory-dark/40 border-y border-border-warm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <EditorialReveal>
          <div className="max-w-2xl">
            <Badge variant="outline" className="mb-3">
              <ShoppingBag className="h-3.5 w-3.5 text-bronze" />
              Where to Buy TD Vithani Products
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-espresso">
              Market Presence & Official Storefronts
            </h2>
            <p className="mt-3 text-sm sm:text-base text-taupe leading-relaxed">
              This corporate website does not process orders. Customers can
              purchase TD Vithani products through our official shopping website
              or active external marketplace listings below.
            </p>
          </div>
        </EditorialReveal>

        {/* Official Company Storefront (Clearly Distinguished) */}
        {officialStores.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-bronze">
              <Building className="h-3.5 w-3.5" />
              Company-Operated Official Storefront
            </div>

            <div className="grid grid-cols-1 gap-6">
              {officialStores.map((store) => (
                <Card
                  key={store.id}
                  className="bg-espresso text-ivory border-espresso shadow-lg"
                >
                  <CardContent className="p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-2xl">
                      <Badge variant="darkOutline">Official Website</Badge>
                      <h3 className="font-serif text-3xl font-semibold text-ivory">
                        {store.name}
                      </h3>
                      <p className="text-sm text-ivory/75 leading-relaxed">
                        {store.description}
                      </p>
                    </div>
                    <Button variant="bronze" size="lg" asChild className="shrink-0">
                      <a href={store.baseUrl} target="_blank" rel="noreferrer">
                        Visit Official Shopping Site
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* External Marketplaces */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-taupe">
            <Globe className="h-3.5 w-3.5 text-bronze" />
            External Marketplaces & Third-Party Platforms
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {externalMarketplaces.map((mkt, idx) => (
              <motion.div
                key={mkt.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="h-full"
              >
                <Card className="h-full flex flex-col justify-between bg-white border-border-warm hover:border-bronze/50 transition-colors">
                  <CardContent className="p-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-10 w-10 items-center justify-center rounded-xl text-white font-serif text-lg font-semibold"
                          style={{ backgroundColor: mkt.accentColor || "#9E6343" }}
                        >
                          {mkt.name.charAt(0)}
                        </span>
                        <div>
                          <h3 className="font-serif text-xl font-semibold text-espresso">
                            {mkt.name}
                          </h3>
                          <p className="text-xs text-taupe">{mkt.tagline}</p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-taupe leading-relaxed">
                        {mkt.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-border-warm flex items-center justify-between">
                      <Badge variant="outline">External Marketplace</Badge>
                      <Button size="sm" variant="ghost" asChild>
                        <a href={mkt.baseUrl} target="_blank" rel="noreferrer">
                          Visit Marketplace
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
