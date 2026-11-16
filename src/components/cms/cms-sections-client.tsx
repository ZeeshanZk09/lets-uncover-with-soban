"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutTemplate,
  ChevronUp,
  ChevronDown,
  Eye,
  EyeOff,
  Edit2,
  CheckCircle2,
  Save,
  RotateCcw,
} from "lucide-react";
import type { CmsHomepageSection } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

interface CmsSectionsClientProps {
  initialSections: CmsHomepageSection[];
}

export function CmsSectionsClient({
  initialSections,
}: Readonly<CmsSectionsClientProps>) {
  const [sections, setSections] = useState<CmsHomepageSection[]>(initialSections);
  const [isSaved, setIsSaved] = useState(false);

  const handleToggle = (id: string) => {
    setSections(
      sections.map((s) => (s.id === id ? { ...s, isEnabled: !s.isEnabled } : s))
    );
  };

  const handleMove = (idx: number, direction: "up" | "down") => {
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= sections.length) return;

    const newSections = [...sections];
    const temp = newSections[idx]!;
    newSections[idx] = newSections[targetIdx]!;
    newSections[targetIdx] = temp;

    // renumber orders
    setSections(newSections.map((s, i) => ({ ...s, order: i + 1 })));
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="bg-surface rounded-xl border border-border p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-xs font-semibold text-muted-foreground">
            {sections.filter((s) => s.isEnabled).length} of {sections.length} sections active on homepage
          </span>
        </div>

        <div className="flex items-center gap-3">
          {isSaved && (
            <span className="text-xs font-semibold text-green-600 flex items-center gap-1 animate-in fade-in">
              <CheckCircle2 className="h-4 w-4" /> Layout arrangement saved!
            </span>
          )}

          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5 shadow-sm"
          >
            <Save className="h-4 w-4" />
            <span>Save Section Order</span>
          </button>
        </div>
      </div>

      {/* Sections Drag/Reorder List */}
      <div className="space-y-3">
        {sections.map((sec, idx) => (
          <div
            key={sec.id}
            className={cn(
              "bg-surface rounded-xl border p-4 sm:p-5 flex items-center justify-between gap-4 transition-all shadow-sm",
              sec.isEnabled
                ? "border-border"
                : "border-border/60 bg-surface-muted/40 opacity-70"
            )}
          >
            <div className="flex items-center gap-4 min-w-0">
              {/* Order Buttons */}
              <div className="flex flex-col gap-1 shrink-0">
                <button
                  onClick={() => handleMove(idx, "up")}
                  disabled={idx === 0}
                  className="p-1 rounded hover:bg-surface-muted text-muted-foreground hover:text-foreground disabled:opacity-20 transition-colors"
                  aria-label="Move section up"
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleMove(idx, "down")}
                  disabled={idx === sections.length - 1}
                  className="p-1 rounded hover:bg-surface-muted text-muted-foreground hover:text-foreground disabled:opacity-20 transition-colors"
                  aria-label="Move section down"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>

              <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">
                {idx + 1}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-foreground truncate">
                    {sec.title}
                  </h3>
                  <Badge variant="outline" className="text-[10px] font-mono shrink-0">
                    type: {sec.type}
                  </Badge>
                </div>
                {sec.subtitle && (
                  <p className="text-xs text-muted-foreground truncate">{sec.subtitle}</p>
                )}
              </div>
            </div>

            {/* Toggle switch */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs text-muted-foreground hidden sm:inline">
                {sec.isEnabled ? "Visible" : "Hidden"}
              </span>
              <button
                type="button"
                onClick={() => handleToggle(sec.id)}
                className={cn(
                  "p-2 rounded-lg border transition-colors",
                  sec.isEnabled
                    ? "border-green-500/30 bg-green-500/10 text-green-700"
                    : "border-border text-muted-foreground hover:bg-surface-muted"
                )}
                title={sec.isEnabled ? "Hide on homepage" : "Show on homepage"}
              >
                {sec.isEnabled ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
