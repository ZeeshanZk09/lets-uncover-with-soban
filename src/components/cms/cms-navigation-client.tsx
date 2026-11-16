"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Menu,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  ExternalLink,
  Save,
  CheckCircle2,
  X,
} from "lucide-react";
import type { CmsNavigationMenu, CmsNavigationItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CmsNavigationClientProps {
  initialMenus: CmsNavigationMenu[];
}

export function CmsNavigationClient({
  initialMenus,
}: Readonly<CmsNavigationClientProps>) {
  const [menus, setMenus] = useState<CmsNavigationMenu[]>(initialMenus);
  const [activeMenuId, setActiveMenuId] = useState<string>(initialMenus[0]?.id ?? "nav-header");
  const [isSaved, setIsSaved] = useState(false);

  // New item state
  const [isAdding, setIsAdding] = useState(false);
  const [newLabel, setNewLabel] = useState("");
  const [newHref, setNewHref] = useState("");
  const [newIsExternal, setNewIsExternal] = useState(false);

  const activeMenu = menus.find((m) => m.id === activeMenuId) ?? menus[0];

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newHref.trim() || !activeMenu) return;

    const newItem: CmsNavigationItem = {
      id: `nav-item-${Date.now()}`,
      label: newLabel.trim(),
      href: newHref.trim(),
      order: activeMenu.items.length + 1,
      isExternal: newIsExternal,
    };

    setMenus(
      menus.map((m) =>
        m.id === activeMenu.id ? { ...m, items: [...m.items, newItem] } : m
      )
    );

    setNewLabel("");
    setNewHref("");
    setNewIsExternal(false);
    setIsAdding(false);
  };

  const handleDeleteItem = (itemId: string) => {
    if (!activeMenu) return;
    setMenus(
      menus.map((m) =>
        m.id === activeMenu.id
          ? { ...m, items: m.items.filter((item) => item.id !== itemId) }
          : m
      )
    );
  };

  const handleMove = (idx: number, direction: "up" | "down") => {
    if (!activeMenu) return;
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= activeMenu.items.length) return;

    const newItems = [...activeMenu.items];
    const temp = newItems[idx]!;
    newItems[idx] = newItems[targetIdx]!;
    newItems[targetIdx] = temp;

    setMenus(
      menus.map((m) =>
        m.id === activeMenu.id
          ? { ...m, items: newItems.map((item, i) => ({ ...item, order: i + 1 })) }
          : m
      )
    );
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Menu Selector & Actions */}
      <div className="bg-surface rounded-xl border border-border p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-2">
          {menus.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveMenuId(m.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors",
                activeMenuId === m.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-surface-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {m.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {isSaved && (
            <span className="text-xs font-semibold text-green-600 flex items-center gap-1 animate-in fade-in">
              <CheckCircle2 className="h-4 w-4" /> Navigation Updated!
            </span>
          )}

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="px-4 py-2 rounded-lg border border-border text-xs sm:text-sm font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1.5 text-foreground"
          >
            <Plus className="h-4 w-4" />
            <span>Add Link</span>
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5 shadow-sm"
          >
            <Save className="h-4 w-4" />
            <span>Save Menu</span>
          </button>
        </div>
      </div>

      {/* Add Item Inline Drawer */}
      {isAdding && (
        <form
          onSubmit={handleAddItem}
          className="bg-surface rounded-xl border border-primary/40 p-5 space-y-4 shadow-sm animate-in fade-in"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">
              Add Link to &ldquo;{activeMenu?.title}&rdquo;
            </h3>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-muted-foreground hover:text-foreground p-1"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Menu Item Label</label>
              <input
                type="text"
                placeholder="e.g., Free Website Offer"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Destination URL or Path</label>
              <input
                type="text"
                placeholder="e.g., /free-website-offer"
                value={newHref}
                onChange={(e) => setNewHref(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background font-mono"
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={newIsExternal}
                onChange={(e) => setNewIsExternal(e.target.checked)}
                className="rounded border-input text-primary accent-primary"
              />
              <span>Opens in new tab (External link)</span>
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
                Add Link
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Menu Links Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="p-4 border-b border-border flex items-center justify-between bg-surface-muted/30">
          <span className="text-xs font-bold text-foreground uppercase tracking-wider">
            {activeMenu?.title} Items ({activeMenu?.items.length})
          </span>
          <span className="text-xs text-muted-foreground">
            Identifier: <code>{activeMenu?.location}</code>
          </span>
        </div>

        <div className="divide-y divide-border">
          {activeMenu?.items.map((item, idx) => (
            <div
              key={item.id}
              className="p-4 flex items-center justify-between gap-4 hover:bg-surface-muted/30 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex flex-col gap-0.5">
                  <button
                    onClick={() => handleMove(idx, "up")}
                    disabled={idx === 0}
                    className="p-0.5 text-muted-foreground hover:text-foreground disabled:opacity-20"
                    title="Move Up"
                  >
                    <ChevronUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleMove(idx, "down")}
                    disabled={idx === (activeMenu?.items.length ?? 0) - 1}
                    className="p-0.5 text-muted-foreground hover:text-foreground disabled:opacity-20"
                    title="Move Down"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="h-7 w-7 rounded-md bg-surface-muted flex items-center justify-center font-bold text-xs text-primary shrink-0">
                  {idx + 1}
                </div>

                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono truncate">
                    {item.href}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {item.isExternal && (
                  <Badge variant="outline" className="text-[10px]">
                    External
                  </Badge>
                )}

                <Link
                  href={item.href}
                  target={item.isExternal ? "_blank" : undefined}
                  className="p-1.5 rounded-lg border border-border hover:bg-surface-muted transition-colors text-muted-foreground hover:text-foreground"
                  title="Test link"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>

                <button
                  onClick={() => handleDeleteItem(item.id)}
                  className="p-1.5 text-muted-foreground hover:text-red-500 rounded transition-colors"
                  title="Remove link"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
