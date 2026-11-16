import type { Metadata } from "next";
import { BlogListClient } from "@/components/blog/blog-list-client";
import { getAllArticles } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Blog & Learning Guides — Lets Uncover",
  description:
    "Read practical insights, actionable tutorials, and industry guides on freelancing, marketing, SEO, and client acquisition.",
};

export default function BlogPage() {
  const initialArticles = getAllArticles();

  return (
    <div className="py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Resource Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mt-1">
            Articles, Playbooks & Insights
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-2">
            Actionable strategies and tactical blueprints written by Pakistani digital entrepreneurs
            and educators.
          </p>
        </div>

        <BlogListClient initialArticles={initialArticles} />
      </div>
    </div>
  );
}
