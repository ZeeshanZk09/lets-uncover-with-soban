"use client";

import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/formatters";
import { getFeaturedArticles } from "@/lib/mock-data";
import { ROUTES } from "@/lib/constants";

export function LatestArticlesSection() {
  const articles = getFeaturedArticles().slice(0, 3);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold tracking-tight">Latest articles</h2>
          <Link href={ROUTES.public.blog} className="text-sm text-primary font-medium hover:underline">
            View all articles
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article.id} className="flex flex-col rounded-xl border border-input bg-background overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fill
                  sizes="(max-width: 768px) 90vw, 30vw"
                  priority
                />
                <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-background/90 backdrop-blur text-xs font-semibold text-foreground">
                  {article.category.name}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                  <time>{formatDate(article.publishedAt)}</time>
                  <span className="mx-1">·</span>
                  <span>{article.readingTime} min read</span>
                </div>
                <Link href={ROUTES.public.blogPost(article.slug)} className="line-clamp-2">
                  <h3 className="text-sm font-semibold leading-tight group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                </Link>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
