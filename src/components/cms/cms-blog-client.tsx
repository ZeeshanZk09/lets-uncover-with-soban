"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  Plus,
  Trash2,
  Edit2,
  Eye,
  CheckCircle2,
  X,
  Calendar,
  Clock,
  Sparkles,
} from "lucide-react";
import type { BlogArticle, BlogCategory } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CmsBlogClientProps {
  initialArticles: BlogArticle[];
  categories: BlogCategory[];
}

export function CmsBlogClient({
  initialArticles,
  categories,
}: Readonly<CmsBlogClientProps>) {
  const [articles, setArticles] = useState<BlogArticle[]>(initialArticles);
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [isAdding, setIsAdding] = useState(false);

  // New article state
  const [newTitle, setNewTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [newCatId, setNewCatId] = useState(categories[0]?.id ?? "bcat-1");
  const [newExcerpt, setNewExcerpt] = useState("");
  const [newReadTime, setNewReadTime] = useState(5);
  const [newStatus, setNewStatus] = useState<BlogArticle["status"]>("published");

  const handleTitleChange = (val: string) => {
    setNewTitle(val);
    setNewSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const chosenCat = categories.find((c) => c.id === newCatId);

    const newArticle: BlogArticle = {
      id: `art-${Date.now()}`,
      title: newTitle.trim(),
      slug: newSlug.trim() || `article-${Date.now()}`,
      excerpt: newExcerpt.trim() || "In-depth instructional guide on high-income freelancing and agency operations.",
      content: "Full article content with headings, paragraphs, and practical advice.",
      coverImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80",
      category: chosenCat ?? { id: "bcat-1", name: "Freelancing", slug: "freelancing" },
      author: "Soban Tariq",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80",
      readingTime: newReadTime,
      tags: ["freelancing"],
      status: newStatus,
      featured: false,
      publishedAt: new Date().toISOString(),
    };

    setArticles([newArticle, ...articles]);
    setNewTitle("");
    setNewSlug("");
    setNewExcerpt("");
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    setArticles(articles.filter((a) => a.id !== id));
  };

  const handleToggleStatus = (id: string) => {
    setArticles(
      articles.map((a) =>
        a.id === id
          ? { ...a, status: a.status === "published" ? "draft" : "published" }
          : a
      )
    );
  };

  const filtered = articles.filter((a) => {
    const matchesCat = selectedCat === "all" || a.category.id === selectedCat;
    const matchesSearch =
      search === "" ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.slug.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="bg-surface rounded-xl border border-border p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search articles by title or slug..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="text-xs sm:text-sm px-3 py-2 rounded-lg border border-input bg-background"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          <span>New Article</span>
        </button>
      </div>

      {/* Add Article Modal */}
      {isAdding && (
        <form
          onSubmit={handleAdd}
          className="bg-surface rounded-xl border border-primary/40 p-5 space-y-4 shadow-sm animate-in fade-in"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">Draft New Blog Article</h3>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Article Headline</label>
              <input
                type="text"
                placeholder="e.g., How to Scale Freelancing to a Remote Agency in Pakistan"
                value={newTitle}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">URL Slug</label>
                <input
                  type="text"
                  value={newSlug}
                  onChange={(e) => setNewSlug(e.target.value)}
                  className="w-full text-xs p-2 rounded-lg border border-input bg-background font-mono"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Category</label>
                <select
                  value={newCatId}
                  onChange={(e) => setNewCatId(e.target.value)}
                  className="w-full text-xs p-2 rounded-lg border border-input bg-background"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as BlogArticle["status"])}
                  className="w-full text-xs p-2 rounded-lg border border-input bg-background"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Article Excerpt</label>
              <textarea
                rows={2}
                placeholder="Brief summary displayed on article cards and search results..."
                value={newExcerpt}
                onChange={(e) => setNewExcerpt(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-3 py-1.5 text-xs rounded-lg border border-border hover:bg-surface-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Save Article
            </button>
          </div>
        </form>
      )}

      {/* Articles Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="p-4 font-semibold">Article Title & Slug</th>
                <th className="p-4 font-semibold">Category</th>
                <th className="p-4 font-semibold">Author</th>
                <th className="p-4 font-semibold">Published</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((art) => {
                const isPublished = art.status === "published";
                return (
                  <tr key={art.id} className="hover:bg-surface-muted/30 transition-colors">
                    <td className="p-4">
                      <div className="space-y-0.5">
                        <p className="font-semibold text-foreground">{art.title}</p>
                        <p className="text-xs text-muted-foreground font-mono">
                          /blog/{art.slug}
                        </p>
                      </div>
                    </td>

                    <td className="p-4 text-xs">
                      <Badge variant="outline" className="text-[10px]">
                        {art.category.name}
                      </Badge>
                    </td>

                    <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                      {art.author}
                    </td>

                    <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(art.publishedAt).toLocaleDateString()}
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      <button
                        onClick={() => handleToggleStatus(art.id)}
                        className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-semibold border transition-colors",
                          isPublished
                            ? "bg-green-500/10 border-green-500/30 text-green-700 dark:text-green-400"
                            : "border-border text-muted-foreground hover:bg-surface-muted"
                        )}
                        title="Click to toggle status"
                      >
                        {(art.status ?? "published").toUpperCase()}
                      </button>
                    </td>

                    <td className="p-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/blog/${art.slug}`}
                          target="_blank"
                          className="p-1.5 rounded-lg border border-border hover:bg-surface-muted transition-colors text-muted-foreground hover:text-foreground"
                          title="View live article"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(art.id)}
                          className="p-1.5 text-muted-foreground hover:text-red-500 rounded transition-colors"
                          title="Delete article"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
