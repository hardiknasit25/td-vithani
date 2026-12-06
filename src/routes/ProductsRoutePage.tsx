import * as React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Package,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function ProductsRoutePage() {
  const { slug } = useParams();
  const { data } = useSiteData();
  const [activeImageIdx, setActiveImageIdx] = React.useState(0);

  // If no slug, render full catalog
  if (!slug) {
    return <ProductsSection />;
  }

  // If slug matches a category slug, render filtered catalog
  const matchedCategory = data.categories.find((c) => c.slug === slug);
  if (matchedCategory) {
    return <ProductsSection initialCategorySlug={matchedCategory.slug} />;
  }

  // Otherwise resolve product slug
  const product = data.products.find((p) => p.slug === slug);
  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-4xl font-semibold text-espresso">
          Product Not Found
        </h1>
        <p className="text-sm text-taupe">
          This product could not be located in our current showcase catalogue.
        </p>
        <Button asChild>
          <Link to="/products">Back to Products</Link>
        </Button>
      </div>
    );
  }

  const brand = data.brands.find((b) => b.id === product.brandId);
  const category = data.categories.find((c) => c.id === product.categoryId);
  const activeListings = product.listings.filter((l) => l.isActive);
  const relatedProducts = data.products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const getMarketplaceName = (marketplaceId: string) =>
    data.marketplaces.find((m) => m.id === marketplaceId)?.name ||
    "External Store";

  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-taupe hover:text-espresso"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Product Showcase
        </Link>

        {/* Product Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="overflow-hidden rounded-[2rem] border border-border-warm bg-ivory-dark p-2 shadow-md">
              <img
                src={
                  product.images[activeImageIdx] ||
                  product.images[0] ||
                  "/images/collection-showcase.jpg"
                }
                alt={product.name}
                className="w-full aspect-square object-cover rounded-[1.5rem]"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setActiveImageIdx(i)}
                    className={`h-20 w-20 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                      activeImageIdx === i
                        ? "border-bronze"
                        : "border-border-warm opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {brand && (
                <Link to={`/brands/${brand.slug}`}>
                  <Badge variant="bronze">{brand.name}</Badge>
                </Link>
              )}
              {category && <Badge variant="outline">{category.name}</Badge>}
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso leading-tight">
              {product.name}
            </h1>

            <p className="text-base text-taupe leading-relaxed">
              {product.fullDescription}
            </p>

            {product.packagingAndSize && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-border-warm bg-ivory-dark/60 px-4 py-2.5 text-sm text-espresso">
                <Package className="h-4 w-4 text-bronze" />
                <span>
                  <strong>Packaging & Size:</strong> {product.packagingAndSize}
                </span>
              </div>
            )}

            {/* Features & Benefits */}
            {product.features.length > 0 && (
              <div className="space-y-2.5">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-bronze">
                  Key Features &amp; Benefits
                </h2>
                <ul className="space-y-2">
                  {product.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-espresso"
                    >
                      <CheckCircle2 className="h-4 w-4 text-bronze mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Ingredients / Specifications & Usage */}
            <div className="grid grid-cols-1 gap-4">
              {product.ingredientsOrSpecs && (
                <Card className="bg-white/85 border-border-warm">
                  <CardContent className="p-4 space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-bronze">
                      Ingredients / Specifications
                    </p>
                    <p className="text-sm text-taupe leading-relaxed">
                      {product.ingredientsOrSpecs}
                    </p>
                  </CardContent>
                </Card>
              )}

              {product.usageInfo && (
                <Card className="bg-white/85 border-border-warm">
                  <CardContent className="p-4 space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-bronze">
                      How to Use
                    </p>
                    <p className="text-sm text-taupe leading-relaxed">
                      {product.usageInfo}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Where to Buy (External Links Only — NO Cart/Checkout) */}
            <div className="rounded-2xl border border-border-warm bg-ivory-dark/70 p-6 space-y-4">
              <div className="flex items-start gap-2 text-xs text-taupe">
                <Info className="h-4 w-4 text-bronze mt-0.5 shrink-0" />
                <span>
                  This corporate showcase does not process orders. Purchase
                  directly through our official shopping website or external
                  marketplace listings below:
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {activeListings.map((listing) => (
                  <Button key={listing.id} variant="default" asChild>
                    <a
                      href={listing.listingUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {listing.ctaLabel ||
                        `Buy on ${getMarketplaceName(listing.marketplaceId)}`}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                ))}

                <Button variant="outline" asChild>
                  <Link to="/become-a-seller">Interested in Selling This?</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-8 border-t border-border-warm space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-espresso">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <Card
                  key={rel.id}
                  className="overflow-hidden bg-white border-border-warm"
                >
                  <img
                    src={rel.images[0] || "/images/collection-showcase.jpg"}
                    alt={rel.name}
                    className="h-44 w-full object-cover"
                  />
                  <CardContent className="p-5 space-y-2">
                    <h3 className="font-serif text-xl font-semibold text-espresso">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-taupe">{rel.shortDescription}</p>
                    <Button size="sm" variant="ghost" asChild>
                      <Link to={`/products/${rel.slug}`}>
                        View Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
