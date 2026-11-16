"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  FileText,
  Edit2,
  History,
  Eye,
  CheckCircle2,
  X,
  Sparkles,
  Globe,
  Save,
} from "lucide-react";
import type { CmsPage, CmsRevision } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CmsPagesClientProps {
  initialPages: CmsPage[];
}

export function CmsPagesClient({ initialPages }: Readonly<CmsPagesClientProps>) {
  const [pages, setPages] = useState<CmsPage[]>(initialPages);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");

  // Edit Page Modal State
  const [editingPage, setEditingPage] = useState<CmsPage | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editMetaTitle, setEditMetaTitle] = useState("");
  const [editMetaDescription, setEditMetaDescription] = useState("");
  const [editStatus, setEditStatus] = useState<CmsPage["status"]>("published");

  // Revisions Modal State
  const [historyPage, setHistoryPage] = useState<CmsPage | null>(null);

  const [notification, setNotification] = useState<string | null>(null);

  const filtered = pages.filter((p) => {
    const matchesSearch =
      search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.slug.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "published" && p.status === "published") ||
      (statusFilter === "draft" && p.status !== "published");
    return matchesSearch && matchesStatus;
  });

  const handleOpenEdit = (p: CmsPage) => {
    setEditingPage(p);
    setEditTitle(p.title);
    setEditMetaTitle(p.seoTitle ?? p.metaTitle ?? "");
    setEditMetaDescription(p.seoDescription ?? p.metaDescription ?? "");
    setEditStatus(p.status);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage) return;

    const newRevision: CmsRevision = {
      id: `rev-${Date.now()}`,
      version: (editingPage.revisions?.length ?? 0) + 1,
      author: "Platform Admin",
      timestamp: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      changeSummary: `Updated SEO metadata and publishing state to ${editStatus}`,
      summary: `Updated SEO metadata and publishing state to ${editStatus}`,
      status: editStatus,
    };

    setPages(
      pages.map((p) =>
        p.id === editingPage.id
          ? {
              ...p,
              title: editTitle.trim(),
              metaTitle: editMetaTitle.trim(),
              metaDescription: editMetaDescription.trim(),
              status: editStatus,
              updatedAt: new Date().toISOString(),
              revisions: [...p.revisions, newRevision],
            }
          : p
      )
    );

    setNotification(`Page "${editTitle}" saved successfully!`);
    setTimeout(() => setNotification(null), 3000);
    setEditingPage(null);
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface p-4 rounded-xl border border-border shadow-sm">
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search pages by title or slug..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setStatusFilter("all")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors",
                statusFilter === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-muted text-muted-foreground hover:text-foreground"
              )}
            >
              All ({pages.length})
            </button>
            <button
              onClick={() => setStatusFilter("published")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors",
                statusFilter === "published"
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-muted text-muted-foreground hover:text-foreground"
              )}
            >
              Published
            </button>
            <button
              onClick={() => setStatusFilter("draft")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors",
                statusFilter === "draft"
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-muted text-muted-foreground hover:text-foreground"
              )}
            >
              Drafts
            </button>
          </div>
        </div>

        {notification && (
          <span className="text-xs font-semibold text-green-600 flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4" /> {notification}
          </span>
        )}
      </div>

      {/* Pages Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="p-4 font-semibold">Page Title & Slug</th>
                <th className="p-4 font-semibold">Sections</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Revisions</th>
                <th className="p-4 font-semibold">Last Modified</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((page) => {
                const publicHref = page.slug === "home" ? "/" : `/${page.slug}`;
                const isPublished = page.status === "published";

                return (
                  <tr key={page.id} className="hover:bg-surface-muted/30 transition-colors">
                    <td className="p-4">
                      <div className="space-y-0.5">
                        <p className="font-semibold text-foreground">{page.title}</p>
                        <p className="text-xs text-muted-foreground font-mono">
                          {publicHref}
                        </p>
                      </div>
                    </td>

                    <td className="p-4 text-xs text-muted-foreground">
                      {page.sections?.length ?? page.sectionsCount ?? 0} modular blocks
                    </td>

                    <td className="p-4">
                      <Badge
                        variant={isPublished ? "secondary" : "outline"}
                        className="text-[10px]"
                      >
                        {page.status.toUpperCase()}
                      </Badge>
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => setHistoryPage(page)}
                        className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                      >
                        <History className="h-3 w-3" />
                        <span>{page.revisions.length} Versions</span>
                      </button>
                    </td>

                    <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(page.updatedAt).toLocaleDateString()}
                    </td>

                    <td className="p-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(page)}
                          className="px-2.5 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1 text-foreground"
                          title="Edit page metadata"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>

                        <Link
                          href={publicHref}
                          target="_blank"
                          className="p-1.5 rounded-lg border border-border hover:bg-surface-muted transition-colors text-muted-foreground hover:text-foreground"
                          title="View public page"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Page Metadata Modal */}
      {editingPage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-surface rounded-2xl border border-border shadow-2xl max-w-lg w-full p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Edit CMS Page Metadata
                </h3>
                <p className="text-xs text-muted-foreground font-mono">
                  Slug: /{editingPage.slug}
                </p>
              </div>
              <button
                onClick={() => setEditingPage(null)}
                className="p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Page Display Title</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">SEO Meta Title</label>
                <input
                  type="text"
                  value={editMetaTitle}
                  onChange={(e) => setEditMetaTitle(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">SEO Meta Description</label>
                <textarea
                  rows={3}
                  value={editMetaDescription}
                  onChange={(e) => setEditMetaDescription(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Publishing State</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as CmsPage["status"])}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                >
                  <option value="published">Published (Live to Public)</option>
                  <option value="draft">Draft (Restricted to Admins)</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingPage(null)}
                  className="px-4 py-2 text-xs rounded-lg border border-border hover:bg-surface-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Revision History Modal */}
      {historyPage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-surface rounded-2xl border border-border shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground">Revision Log</h3>
                <p className="text-xs text-muted-foreground">{historyPage.title}</p>
              </div>
              <button
                onClick={() => setHistoryPage(null)}
                className="p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto divide-y divide-border">
              {historyPage.revisions.map((rev) => (
                <div key={rev.id} className="pt-3 first:pt-0 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">{rev.author}</span>
                    <span className="text-[10px] text-muted-foreground">
                      {new Date(rev.timestamp ?? rev.createdAt ?? "2024-03-01").toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{rev.changeSummary ?? rev.summary}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setHistoryPage(null)}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-border hover:bg-surface-muted"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
