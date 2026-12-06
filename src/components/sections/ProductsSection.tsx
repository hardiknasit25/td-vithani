import * as React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Package, Search } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";

interface ProductsSectionProps {
  initialCategorySlug?: string;
  featuredOnly?: boolean;
  showFilters?: boolean;
}

export function ProductsSection({
  initialCategorySlug = "all",
  featuredOnly = false,
  showFilters = true,
}: ProductsSectionProps) {
  const { data } = useSiteData();
  const [search, setSearch] = React.useState("");
  const [selectedBrandId, setSelectedBrandId] = React.useState("all");
  const [selectedCategoryId, setSelectedCategoryId] = React.useState("all");

  React.useEffect(() => {
    if (initialCategorySlug && initialCategorySlug !== "all") {
      const match = data.categories.find((c) => c.slug === initialCategorySlug);
      setSelectedCategoryId(match ? match.id : "all");
    } else {
      setSelectedCategoryId("all");
    }
  }, [initialCategorySlug, data.categories]);

  const filteredProducts = React.useMemo(() => {
    return data.products.filter((product) => {
      if (featuredOnly && !product.isFeatured) return false;
      if (selectedBrandId !== "all" && product.brandId !== selectedBrandId) {
        return false;
      }
      if (
        selectedCategoryId !== "all" &&
        product.categoryId !== selectedCategoryId
      ) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${product.name} ${product.shortDescription} ${product.packagingAndSize}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    data.products,
    featuredOnly,
    selectedBrandId,
    selectedCategoryId,
    search,
  ]);

  const getBrandName = (brandId: string) =>
    data.brands.find((b) => b.id === brandId)?.name || "TD Vithani";
  const getCategoryName = (catId: string) =>
    data.categories.find((c) => c.id === catId)?.name || "Personal Care";

  const HeadingTag = featuredOnly ? "h2" : "h1";

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <Badge variant="outline" className="mb-3">
                <Package className="h-3.5 w-3.5 text-bronze" />
                Product Showcase · Information Only
              </Badge>
              <HeadingTag className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-espresso">
                {featuredOnly ? "Featured Product Collections" : "Our Products"}
              </HeadingTag>
              <p className="mt-3 text-sm sm:text-base text-taupe leading-relaxed">
                Explore product information, features, and specifications across
                our portfolio. Direct purchasing takes place on our official
                shopping website and authorized external marketplaces.
              </p>
            </div>

            {featuredOnly && (
              <Button variant="outline" asChild>
                <Link to="/products">
                  Explore Full Catalogue
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </EditorialReveal>

        {showFilters && (
          <div className="mb-8 rounded-2xl border border-border-warm bg-white/80 p-4 sm:p-5 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-taupe absolute left-3.5 top-1/2 -translate-y-1/2" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products by name or packaging..."
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedBrandId}
                onChange={(e) => setSelectedBrandId(e.target.value)}
                aria-label="Filter by brand"
                className="rounded-xl border border-border-warm bg-white px-3.5 py-2.5 text-sm leading-6 text-espresso focus:outline-none focus:ring-2 focus:ring-bronze/35"
              >
                <option value="all">All Brands</option>
                {data.brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>

              <select
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
                aria-label="Filter by category"
                className="rounded-xl border border-border-warm bg-white px-3.5 py-2.5 text-sm leading-6 text-espresso focus:outline-none focus:ring-2 focus:ring-bronze/35"
              >
                <option value="all">All Categories</option>
                {data.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <Card className="bg-white/80 border-border-warm">
            <CardContent className="p-10 text-center space-y-3">
              <p className="font-serif text-2xl text-espresso">
                No matching products found
              </p>
              <p className="text-sm text-taupe">
                Try clearing your search or selecting another brand/category.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearch("");
                  setSelectedBrandId("all");
                  setSelectedCategoryId("all");
                }}
              >
                Reset Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => {
              const primaryListing = product.listings.find((l) => l.isActive);
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  whileHover={{ y: -5 }}
                  className="h-full"
                >
                  <Card className="h-full overflow-hidden flex flex-col justify-between bg-white border-border-warm hover:border-bronze/50 transition-all">
                    <div>
                      <Link
                        to={`/products/${product.slug}`}
                        className="block relative h-56 overflow-hidden bg-ivory-dark"
                      >
                        <img
                          src={product.images[0] || "/images/collection-showcase.jpg"}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute top-3.5 left-3.5 flex gap-2">
                          <Badge variant="secondary">
                            {getCategoryName(product.categoryId)}
                          </Badge>
                        </div>
                      </Link>

                      <CardContent className="p-6 space-y-2.5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-bronze">
                          {getBrandName(product.brandId)}
                        </p>
                        <Link to={`/products/${product.slug}`}>
                          <h3 className="font-serif text-2xl font-semibold text-espresso hover:text-bronze transition-colors">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-taupe leading-relaxed">
                          {product.shortDescription}
                        </p>
                        {product.packagingAndSize && (
                          <p className="text-xs text-espresso/80 pt-1">
                            Size / Packaging: {product.packagingAndSize}
                          </p>
                        )}
                      </CardContent>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-border-warm flex items-center justify-between gap-2">
                      <Button size="sm" variant="default" asChild>
                        <Link to={`/products/${product.slug}`}>
                          Product Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>

                      {primaryListing && (
                        <Button size="sm" variant="outline" asChild>
                          <a
                            href={primaryListing.listingUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Where to Buy
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
