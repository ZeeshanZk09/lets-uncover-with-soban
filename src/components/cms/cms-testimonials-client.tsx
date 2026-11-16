"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Star,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  X,
  Search,
  Sparkles,
} from "lucide-react";
import type { Testimonial } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CmsTestimonialsClientProps {
  initialTestimonials: Testimonial[];
}

export function CmsTestimonialsClient({
  initialTestimonials,
}: Readonly<CmsTestimonialsClientProps>) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [search, setSearch] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  // New testimonial form state
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newCourseName, setNewCourseName] = useState("Client Hunting Methodology");
  const [newQuote, setNewQuote] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newIsFeatured, setNewIsFeatured] = useState(true);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newQuote.trim()) return;

    const newTestimonial: Testimonial = {
      id: `test-${Date.now()}`,
      name: newName.trim(),
      role: newRole.trim() || "Freelancer",
      quote: newQuote.trim(),
      courseName: newCourseName,
      rating: newRating,
      featured: newIsFeatured,
    };

    setTestimonials([newTestimonial, ...testimonials]);
    setNewName("");
    setNewRole("");
    setNewQuote("");
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    setTestimonials(testimonials.filter((t) => t.id !== id));
  };

  const handleToggleFeatured = (id: string) => {
    setTestimonials(
      testimonials.map((t) => (t.id === id ? { ...t, featured: !t.featured } : t))
    );
  };

  const filtered = testimonials.filter((t) => {
    return (
      search === "" ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.quote.toLowerCase().includes(search.toLowerCase()) ||
      (t.courseName && t.courseName.toLowerCase().includes(search.toLowerCase()))
    );
  });

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="bg-surface rounded-xl border border-border p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search testimonials by name or quote..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* Add Testimonial Drawer */}
      {isAdding && (
        <form
          onSubmit={handleAdd}
          className="bg-surface rounded-xl border border-primary/40 p-5 space-y-4 shadow-sm animate-in fade-in"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">Add Student Success Story</h3>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Student Name</label>
              <input
                type="text"
                placeholder="e.g., Usman Ali"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Role / Title / Location</label>
              <input
                type="text"
                placeholder="e.g., Top Rated Freelancer, Lahore"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Course Program</label>
              <input
                type="text"
                placeholder="e.g., Client Hunting Methodology"
                value={newCourseName}
                onChange={(e) => setNewCourseName(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-foreground">Student Quote & Review</label>
            <textarea
              rows={3}
              placeholder="What tangible outcomes or client wins did the student achieve after taking the course?"
              value={newQuote}
              onChange={(e) => setNewQuote(e.target.value)}
              className="w-full text-xs sm:text-sm p-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={newIsFeatured}
                onChange={(e) => setNewIsFeatured(e.target.checked)}
                className="rounded border-input text-primary accent-primary"
              />
              <span>Feature on Homepage and Success Stories</span>
            </label>

            <div className="flex items-center gap-2">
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
                Publish Story
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="bg-surface rounded-xl border border-border p-5 space-y-3 flex flex-col justify-between hover:border-primary/40 transition-colors shadow-sm"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-foreground">{t.name}</h3>
                    <p className="text-[11px] text-muted-foreground">{t.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleToggleFeatured(t.id)}
                    className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-semibold border transition-colors",
                      t.featured
                        ? "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-400"
                        : "border-border text-muted-foreground hover:bg-surface-muted"
                    )}
                  >
                    {t.featured ? "Featured" : "Standard"}
                  </button>

                  <button
                    onClick={() => handleDelete(t.id)}
                    className="p-1 text-muted-foreground hover:text-red-500 rounded"
                    title="Delete story"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center text-amber-500">
                {Array.from({ length: t.rating ?? 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-amber-500" />
                ))}
              </div>

              <p className="text-xs sm:text-sm text-foreground/90 italic leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>

            {t.courseName && (
              <div className="pt-2 border-t border-border/60 text-[11px] text-muted-foreground truncate">
                Completed: <strong>{t.courseName}</strong>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
