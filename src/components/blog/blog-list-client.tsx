"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/formatters";
import {
  filterArticles,
  getFeaturedArticles,
  getBlogCategoryBySlug,
  type Article,
} from "@/lib/mock-data";
import { Pagination } from "@/components/ui/pagination";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface BlogListClientProps {
  initialArticles?: Article[];
}

export function BlogListClient({ initialArticles }: BlogListClientProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  const articles = filterArticles({
    search: query,
    category,
    page,
    pageSize: 9,
  });

  const featured = getFeaturedArticles().slice(0, 2);

  return (
    <div className="space-y-8">
      {/* Top Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between pb-6 border-b border-border">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search guides, strategies, and tutorials…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            className="w-full h-10 pl-9 pr-3 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 text-xs">
          {[
            { slug: "", label: "All Topics" },
            { slug: "freelancing", label: "Freelancing" },
            { slug: "seo", label: "SEO" },
            { slug: "digital-marketing", label: "Digital Marketing" },
            { slug: "youtube", label: "YouTube" },
            { slug: "ecommerce", label: "E-commerce" },
            { slug: "ai", label: "AI" },
          ].map((cat) => {
            const isSelected = category === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setCategory(cat.slug);
                  setPage(1);
                }}
                className={cn(
                  "px-3 py-1.5 rounded-full border text-xs font-medium whitespace-nowrap transition-colors",
                  isSelected
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-input bg-card hover:bg-muted text-foreground",
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Articles Section (when no filter active) */}
      {!query && !category && page === 1 && (
        <div className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Featured Editorial Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((article) => (
              <Link
                key={article.id}
                href={`/blog/${article.slug}`}
                className="flex flex-col sm:flex-row gap-4 rounded-xl border border-input bg-card overflow-hidden group shadow-sm hover:border-primary/40 transition-all p-3"
              >
                <div className="relative h-44 sm:h-36 sm:w-48 rounded-lg overflow-hidden shrink-0 bg-muted">
                  <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <span className="text-[11px] text-primary font-bold uppercase tracking-wider">
                      {article.category.name}
                    </span>
                    <h3 className="mt-1 text-base font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-2">
                    <time>{formatDate(article.publishedAt)}</time>
                    <span>&bull;</span>
                    <span>{article.readingTime} min read</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Articles Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Showing <strong className="text-foreground">{articles.data.length}</strong> of{" "}
            <strong className="text-foreground">{articles.total}</strong> articles
          </span>
        </div>

        {articles.data.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-input rounded-xl bg-card/40">
            <span className="text-3xl mb-2 block">📰</span>
            <h3 className="text-base font-semibold">No articles found</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Try searching for different keywords or select another topic.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.data.map((article) => (
              <article
                key={article.id}
                className="flex flex-col rounded-xl border border-input bg-card overflow-hidden group shadow-sm hover:border-primary/40 transition-all"
              >
                <div className="relative h-48 overflow-hidden bg-muted">
                  <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center px-2 py-0.5 rounded-md bg-background/90 backdrop-blur text-[10px] font-bold text-foreground shadow-xs">
                    {article.category.name}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
                      <time>{formatDate(article.publishedAt)}</time>
                      <span>&bull;</span>
                      <span>{article.readingTime} min read</span>
                    </div>

                    <Link href={`/blog/${article.slug}`}>
                      <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                    </Link>

                    <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-border flex items-center justify-between text-xs font-semibold text-primary">
                    <Link href={`/blog/${article.slug}`} className="hover:underline">
                      Read Complete Guide &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {articles.totalPages > 1 && (
          <div className="mt-12 flex justify-center">
            <Pagination
              page={articles.page}
              totalPages={articles.totalPages}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>
    </div>
  );
}
