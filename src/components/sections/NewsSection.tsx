import { Link } from "react-router-dom";
import { ArrowRight, Newspaper } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";

export function NewsSection({ limit }: { limit?: number }) {
  const { data } = useSiteData();
  const posts = limit ? data.newsPosts.slice(0, limit) : data.newsPosts;

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <Badge variant="outline" className="mb-3">
                <Newspaper className="h-3.5 w-3.5 text-bronze" />
                Editorial & Corporate Updates
              </Badge>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-espresso">
                News & Updates
              </h2>
            </div>

            {limit && (
              <Button variant="outline" asChild>
                <Link to="/news">
                  View All Updates
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card
              key={post.id}
              className="overflow-hidden flex flex-col justify-between bg-white border-border-warm hover:border-bronze/50 transition-colors"
            >
              <div>
                <Link
                  to={`/news/${post.slug}`}
                  className="block h-48 overflow-hidden bg-ivory-dark"
                >
                  <img
                    src={post.coverImageUrl || "/images/hero-editorial.jpg"}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </Link>
                <CardContent className="p-6 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-taupe">
                    <Badge variant="secondary">{post.category}</Badge>
                    <span>
                      {new Date(post.publishedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <Link to={`/news/${post.slug}`}>
                    <h3 className="font-serif text-2xl font-semibold text-espresso hover:text-bronze transition-colors">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-taupe leading-relaxed">
                    {post.excerpt}
                  </p>
                </CardContent>
              </div>
              <div className="px-6 pb-6">
                <Button size="sm" variant="ghost" asChild>
                  <Link to={`/news/${post.slug}`}>
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
