import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Layers } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function BrandDetailPage() {
  const { brandSlug } = useParams();
  const { data } = useSiteData();

  const brand = data.brands.find((b) => b.slug === brandSlug);

  if (!brand) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-4xl font-semibold text-espresso">
          Brand Not Found
        </h1>
        <p className="text-sm text-taupe">
          The requested brand profile could not be found in the TD Vithani
          portfolio.
        </p>
        <Button asChild>
          <Link to="/brands">Back to Our Brands</Link>
        </Button>
      </div>
    );
  }

  const brandProducts = data.products.filter((p) => p.brandId === brand.id);

  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <Link
          to="/brands"
          className="inline-flex items-center gap-2 text-sm font-medium text-taupe hover:text-espresso"
        >
          <ArrowLeft className="h-4 w-4" />
          All TD Vithani Brands
        </Link>

        {/* Brand Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-espresso text-champagne font-serif text-lg font-semibold">
                {brand.logoText}
              </span>
              <Badge variant="bronze" className="capitalize">
                {brand.status}
              </Badge>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso">
              {brand.name}
            </h1>
            <p className="text-base font-medium text-bronze">{brand.tagline}</p>
            <p className="text-base text-taupe leading-relaxed">{brand.story}</p>

            <div className="rounded-2xl border border-border-warm bg-ivory-dark/60 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-bronze mb-1">
                Brand Philosophy
              </p>
              <p className="text-sm text-espresso leading-relaxed">
                {brand.philosophy}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {brand.categories.map((cat) => (
                <Badge key={cat} variant="secondary">
                  <Layers className="h-3 w-3 text-bronze" />
                  {cat}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {brand.officialWebsiteUrl && (
                <Button variant="default" asChild>
                  <a
                    href={brand.officialWebsiteUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit Official Shopping Site
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              )}
              <Button variant="bronze" asChild>
                <Link to="/become-a-seller">Apply to Sell This Brand</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/contact-us">Business Enquiry</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-border-warm bg-ivory-dark p-2.5 shadow-lg">
              <img
                src={brand.heroImageUrl || "/images/hero-editorial.jpg"}
                alt={brand.name}
                className="w-full aspect-[4/3.6] object-cover rounded-[1.5rem]"
              />
            </div>
          </div>
        </div>

        {/* Brand Featured Products */}
        <div className="space-y-6 pt-6 border-t border-border-warm">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-3xl font-semibold text-espresso">
              Products by {brand.name}
            </h2>
            <Button variant="ghost" asChild>
              <Link to="/products">
                View Full Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {brandProducts.length === 0 ? (
            <Card className="bg-white/80">
              <CardContent className="p-8 text-sm text-taupe">
                Products for this brand can be added dynamically through the
                Admin Products Manager.
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {brandProducts.map((prod) => (
                <Card
                  key={prod.id}
                  className="overflow-hidden bg-white border-border-warm"
                >
                  <img
                    src={prod.images[0] || "/images/collection-showcase.jpg"}
                    alt={prod.name}
                    className="h-48 w-full object-cover"
                  />
                  <CardContent className="p-5 space-y-3">
                    <h3 className="font-serif text-xl font-semibold text-espresso">
                      {prod.name}
                    </h3>
                    <p className="text-sm text-taupe">
                      {prod.shortDescription}
                    </p>
                    <Button size="sm" asChild>
                      <Link to={`/products/${prod.slug}`}>
                        View Product Info
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
