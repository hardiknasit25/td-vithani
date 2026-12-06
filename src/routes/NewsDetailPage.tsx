import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function NewsDetailPage() {
  const { articleSlug } = useParams();
  const { data } = useSiteData();
  const post = data.newsPosts.find((p) => p.slug === articleSlug);

  if (!post) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-4xl font-semibold text-espresso">
          Article Not Found
        </h1>
        <Button asChild>
          <Link to="/news">Back to News & Updates</Link>
        </Button>
      </div>
    );
  }

  return (
    <article className="py-12 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-8">
        <Link
          to="/news"
          className="inline-flex items-center gap-2 text-sm font-medium text-taupe hover:text-espresso"
        >
          <ArrowLeft className="h-4 w-4" />
          All News & Updates
        </Link>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Badge variant="bronze">{post.category}</Badge>
            <span className="text-xs text-taupe">
              {new Date(post.publishedAt).toLocaleDateString()}
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-espresso leading-tight">
            {post.title}
          </h1>
          <p className="text-lg text-taupe leading-relaxed">{post.excerpt}</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border-warm">
          <img
            src={post.coverImageUrl || "/images/hero-editorial.jpg"}
            alt={post.title}
            className="w-full max-h-[420px] object-cover"
          />
        </div>

        <div className="space-y-4 text-base text-espresso/90 leading-relaxed whitespace-pre-line">
          {post.content}
        </div>
      </div>
    </article>
  );
}
