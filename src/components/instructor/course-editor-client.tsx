"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Save,
  CheckCircle2,
  ChevronLeft,
  Plus,
  Trash2,
  DollarSign,
  Layers,
  Sparkles,
  Image as ImageIcon,
  Check,
} from "lucide-react";
import type { Course, Category } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CourseEditorClientProps {
  course?: Course | null;
  categories: Category[];
  isNew?: boolean;
}

export function CourseEditorClient({
  course,
  categories,
  isNew = false,
}: Readonly<CourseEditorClientProps>) {
  const router = useRouter();

  // Active form section
  const [activeTab, setActiveTab] = useState<"basics" | "pricing" | "media" | "outcomes">("basics");

  // Form states
  const [title, setTitle] = useState(course?.title ?? "");
  const [slug, setSlug] = useState(course?.slug ?? "");
  const [categoryId, setCategoryId] = useState(course?.categoryId ?? categories[0]?.id ?? "cat-1");
  const [level, setLevel] = useState<Course["level"]>(course?.level ?? "Beginner");
  const [language, setLanguage] = useState(course?.language ?? "Urdu & English");
  const [description, setDescription] = useState(course?.description ?? "");
  const [price, setPrice] = useState(course?.price ?? 4999);
  const [salePrice, setSalePrice] = useState(course?.salePrice ?? 2999);
  const [imageUrl, setImageUrl] = useState(course?.image ?? "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80");
  const [learningOutcomes, setLearningOutcomes] = useState<string[]>(
    course?.learningOutcomes ?? [
      "Master end-to-end client acquisition strategy",
      "Craft winning freelance proposals that convert high-ticket leads",
      "Set up repeatable business systems and freelance contracts",
    ]
  );
  const [newOutcome, setNewOutcome] = useState("");
  const [status, setStatus] = useState<Course["status"]>(course?.status ?? "draft");
  const [isSaved, setIsSaved] = useState(false);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (isNew) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
    }
  };

  const handleAddOutcome = () => {
    if (!newOutcome.trim()) return;
    setLearningOutcomes([...learningOutcomes, newOutcome.trim()]);
    setNewOutcome("");
  };

  const handleRemoveOutcome = (idx: number) => {
    setLearningOutcomes(learningOutcomes.filter((_, i) => i !== idx));
  };

  const handleSave = (publish: boolean = false) => {
    if (publish) setStatus("published");
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      router.push("/instructor/courses");
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Header Card */}
      <div className="bg-surface rounded-xl border border-border p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <Link
            href="/instructor/courses"
            className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Back to Courses
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {isNew ? "Create New Course" : `Edit Course: ${course?.title}`}
          </h1>
          <p className="text-xs text-muted-foreground">
            Configure metadata, pricing in PKR, learning outcomes, and course imagery.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isSaved && (
            <span className="text-xs font-semibold text-green-600 flex items-center gap-1 animate-in fade-in">
              <CheckCircle2 className="h-4 w-4" /> Changes Saved!
            </span>
          )}

          <button
            onClick={() => handleSave(false)}
            className="px-4 py-2 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors text-foreground"
          >
            Save Draft
          </button>

          <button
            onClick={() => handleSave(true)}
            className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5 shadow-sm"
          >
            <Save className="h-4 w-4" />
            <span>Publish Course</span>
          </button>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-border overflow-x-auto bg-surface rounded-t-xl px-4 pt-2">
        <button
          onClick={() => setActiveTab("basics")}
          className={cn(
            "px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap",
            activeTab === "basics"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          1. Basic Information
        </button>
        <button
          onClick={() => setActiveTab("pricing")}
          className={cn(
            "px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap",
            activeTab === "pricing"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          2. Pricing & Currency
        </button>
        <button
          onClick={() => setActiveTab("media")}
          className={cn(
            "px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap",
            activeTab === "media"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          3. Media & Thumbnail
        </button>
        <button
          onClick={() => setActiveTab("outcomes")}
          className={cn(
            "px-4 py-2.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap",
            activeTab === "outcomes"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          4. Outcomes & Syllabus
        </button>
      </div>

      {/* Form Container */}
      <div className="bg-surface rounded-b-xl border border-t-0 border-border p-6 sm:p-8 space-y-6 shadow-sm">
        {/* TAB 1: BASICS */}
        {activeTab === "basics" && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Course Title</label>
              <input
                type="text"
                placeholder="e.g., Client Hunting Methodology 2026"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full text-sm p-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">URL Slug</label>
                <input
                  type="text"
                  placeholder="client-hunting-methodology"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Course Category</label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Difficulty Level</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as Course["level"])}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="All Levels">All Levels</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Instructional Language</label>
                <input
                  type="text"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  placeholder="Urdu & English"
                  className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Course Overview & Description</label>
              <textarea
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the target audience, core methodologies taught, and career transformation..."
                className="w-full text-xs sm:text-sm p-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
        )}

        {/* TAB 2: PRICING */}
        {activeTab === "pricing" && (
          <div className="space-y-5 max-w-xl">
            <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl space-y-1">
              <h4 className="text-xs font-bold text-primary">Pakistani Rupees (PKR) Standard</h4>
              <p className="text-xs text-muted-foreground">
                All course prices on Lets Uncover are denominated in PKR with instant manual bank and digital wallet support.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Regular Price (PKR)</label>
                <input
                  type="number"
                  min="0"
                  step="500"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full text-sm p-2.5 rounded-lg border border-input bg-background"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Sale / Promotional Price (PKR)</label>
                <input
                  type="number"
                  min="0"
                  step="500"
                  value={salePrice}
                  onChange={(e) => setSalePrice(Number(e.target.value))}
                  className="w-full text-sm p-2.5 rounded-lg border border-input bg-background"
                />
              </div>
            </div>

            {salePrice < price && (
              <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-xs font-medium text-green-700 dark:text-green-400">
                A discount of {Math.round(((price - salePrice) / price) * 100)}% will be displayed to students on the course storefront.
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MEDIA */}
        {activeTab === "media" && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Course Cover Image URL</label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
              />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-muted-foreground">Thumbnail Preview</span>
              <div className="relative aspect-video max-w-md rounded-xl overflow-hidden border border-border bg-surface-muted shadow-sm">
                <Image
                  src={imageUrl}
                  alt="Thumbnail Preview"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 448px"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: OUTCOMES */}
        {activeTab === "outcomes" && (
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground">
                What will students learn in this program?
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g., Master high-conversion outreach emails and cold calling..."
                  value={newOutcome}
                  onChange={(e) => setNewOutcome(e.target.value)}
                  className="flex-1 text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                />
                <button
                  type="button"
                  onClick={handleAddOutcome}
                  disabled={!newOutcome.trim()}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors inline-flex items-center gap-1"
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              {learningOutcomes.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg border border-border bg-background text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-2.5 flex-1 pr-2">
                    <Check className="h-4 w-4 text-green-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveOutcome(idx)}
                    className="p-1 text-muted-foreground hover:text-red-500 rounded"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
