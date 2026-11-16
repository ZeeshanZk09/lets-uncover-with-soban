"use client";

import React, { useState } from "react";
import {
  HelpCircle,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  X,
  Search,
} from "lucide-react";
import type { CmsFaq } from "@/types";
import { Badge } from "@/components/ui/badge";

interface CmsFaqsClientProps {
  initialFaqs: CmsFaq[];
}

export function CmsFaqsClient({ initialFaqs }: Readonly<CmsFaqsClientProps>) {
  const [faqs, setFaqs] = useState<CmsFaq[]>(initialFaqs);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isAdding, setIsAdding] = useState(false);

  // New FAQ state
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [newCategory, setNewCategory] = useState("General");

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editQ, setEditQ] = useState("");
  const [editA, setEditA] = useState("");

  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim()) return;

    const newFaq: CmsFaq = {
      id: `faq-${Date.now()}`,
      category: newCategory,
      question: newQuestion.trim(),
      answer: newAnswer.trim(),
      order: faqs.length + 1,
    };

    setFaqs([...faqs, newFaq]);
    setNewQuestion("");
    setNewAnswer("");
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    setFaqs(faqs.filter((f) => f.id !== id));
  };

  const handleStartEdit = (f: CmsFaq) => {
    setEditingId(f.id);
    setEditQ(f.question);
    setEditA(f.answer);
  };

  const handleSaveEdit = (id: string) => {
    setFaqs(
      faqs.map((f) =>
        f.id === id ? { ...f, question: editQ.trim(), answer: editA.trim() } : f
      )
    );
    setEditingId(null);
  };

  const categories = Array.from(new Set(faqs.map((f) => f.category)));

  const filtered = faqs.filter((f) => {
    const matchesCat = selectedCategory === "all" || f.category === selectedCategory;
    const matchesSearch =
      search === "" ||
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase());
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
              placeholder="Search questions or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="text-xs sm:text-sm px-3 py-2 rounded-lg border border-input bg-background"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Add New FAQ</span>
        </button>
      </div>

      {/* Add FAQ Drawer */}
      {isAdding && (
        <form
          onSubmit={handleAddFaq}
          className="bg-surface rounded-xl border border-primary/40 p-5 space-y-4 shadow-sm animate-in fade-in"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">Add New Frequently Asked Question</h3>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-semibold text-foreground">Question Text</label>
              <input
                type="text"
                placeholder="e.g., How do I access video lessons after payment?"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Category</label>
              <input
                type="text"
                placeholder="General / Enrollment / Payments"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-foreground">Answer Content</label>
            <textarea
              rows={3}
              placeholder="Provide a concise, helpful explanation for prospective learners..."
              value={newAnswer}
              onChange={(e) => setNewAnswer(e.target.value)}
              className="w-full text-xs sm:text-sm p-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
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
              Publish FAQ
            </button>
          </div>
        </form>
      )}

      {/* FAQs List */}
      <div className="space-y-3">
        {filtered.map((faq) => {
          const isEditing = editingId === faq.id;

          return (
            <div
              key={faq.id}
              className="bg-surface rounded-xl border border-border p-5 space-y-3 shadow-sm hover:border-primary/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1 flex-1">
                  <Badge variant="outline" className="text-[10px]">
                    {faq.category}
                  </Badge>

                  {isEditing ? (
                    <input
                      type="text"
                      value={editQ}
                      onChange={(e) => setEditQ(e.target.value)}
                      className="w-full text-sm font-bold p-2 rounded-lg border border-primary bg-background mt-1"
                    />
                  ) : (
                    <h3 className="text-sm sm:text-base font-bold text-foreground">
                      {faq.question}
                    </h3>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => (isEditing ? handleSaveEdit(faq.id) : handleStartEdit(faq))}
                    className="p-1.5 text-muted-foreground hover:text-primary rounded"
                    title={isEditing ? "Save changes" : "Edit question"}
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(faq.id)}
                    className="p-1.5 text-muted-foreground hover:text-red-500 rounded"
                    title="Delete question"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {isEditing ? (
                <div className="space-y-2 pt-1">
                  <textarea
                    rows={3}
                    value={editA}
                    onChange={(e) => setEditA(e.target.value)}
                    className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-primary bg-background"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1 text-xs rounded border border-border"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveEdit(faq.id)}
                      className="px-4 py-1 text-xs font-semibold rounded bg-primary text-primary-foreground"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
