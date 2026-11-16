import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/formatters";
import {
  getArticleBySlug,
  getArticlesByCategory,
  BLOG_ARTICLES,
} from "@/lib/mock-data";

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getArticlesByCategory(article.category.slug)
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="py-8">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span className="mx-1">/</span>
          <Link href="/blog" className="hover:text-primary transition-colors">
            Blog
          </Link>
          <span className="mx-1">/</span>
          <span className="text-foreground font-medium">{article.title}</span>
        </nav>

        <article className="prose prose-lg max-w-none">
          <div className="relative mb-8 rounded-2xl border border-input overflow-hidden">
            <Image
              src={article.coverImage}
              alt={article.title}
              className="h-64 w-full object-cover"
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              priority
            />
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-6">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-8">
            <Image
              src={
                article.authorAvatar ??
                "https://images.unsplash.com/photo-1535713875002-d1d0cf378f37?w=200&q=80"
              }
              alt={article.author}
              className="h-8 w-8 rounded-full object-cover"
              width={32}
              height={32}
              sizes="32px"
              priority
            />
            <div>
              <p className="text-sm font-semibold">{article.author}</p>
              <p className="text-[10px]">{article.category.name}</p>
            </div>
            <span className="mx-auto">·</span>
            <time>{formatDate(article.publishedAt)}</time>
            <span className="mx-auto">·</span>
            <span>{article.readingTime} min read</span>
          </div>
          <div className="text-muted-foreground leading-relaxed">
            <p className="mb-6">{article.excerpt}</p>
            <div
              className="prose prose-invert text-muted-foreground max-w-none"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </article>

        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border">
            <h2 className="text-2xl font-bold mb-6">Related articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((a) => (
                <Link
                  key={a.id}
                  href={`/blog/${a.slug}`}
                  className="flex flex-col rounded-xl border border-input bg-background overflow-hidden group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={a.coverImage}
                      alt={a.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fill
                      sizes="(max-width: 768px) 90vw, 30vw"
                      priority
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-xs text-primary font-medium">
                      {a.category.name}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold leading-tight group-hover:text-primary transition-colors">
                      {a.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                      {a.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
