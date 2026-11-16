"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  ExternalLink,
  ArrowRight,
  Filter,
} from "lucide-react";
import type { AssignmentSubmission, Assignment, Course, User } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface EnrichedSubmission extends AssignmentSubmission {
  assignment?: Assignment | null;
  course?: Course | null;
  student?: User | null;
}

interface SubmissionsListClientProps {
  initialSubmissions: EnrichedSubmission[];
}

export function SubmissionsListClient({
  initialSubmissions,
}: Readonly<SubmissionsListClientProps>) {
  const [submissions] = useState<EnrichedSubmission[]>(initialSubmissions);
  const [statusFilter, setStatusFilter] = useState<"all" | "submitted" | "graded" | "returned">(
    "all"
  );
  const [search, setSearch] = useState("");

  const filtered = submissions.filter((sub) => {
    const matchesStatus = statusFilter === "all" || sub.status === statusFilter;
    const matchesSearch =
      search === "" ||
      sub.student?.name.toLowerCase().includes(search.toLowerCase()) ||
      sub.assignment?.title.toLowerCase().includes(search.toLowerCase()) ||
      sub.course?.title.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const pendingCount = submissions.filter((s) => s.status === "submitted").length;
  const gradedCount = submissions.filter((s) => s.status === "graded").length;

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="bg-surface rounded-xl border border-border p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by student, assignment, or course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            onClick={() => setStatusFilter("all")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap",
              statusFilter === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-surface-muted text-muted-foreground hover:text-foreground"
            )}
          >
            All ({submissions.length})
          </button>
          <button
            onClick={() => setStatusFilter("submitted")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap",
              statusFilter === "submitted"
                ? "bg-primary text-primary-foreground"
                : "bg-surface-muted text-muted-foreground hover:text-foreground"
            )}
          >
            Pending Review ({pendingCount})
          </button>
          <button
            onClick={() => setStatusFilter("graded")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap",
              statusFilter === "graded"
                ? "bg-primary text-primary-foreground"
                : "bg-surface-muted text-muted-foreground hover:text-foreground"
            )}
          >
            Graded ({gradedCount})
          </button>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="p-4 font-semibold">Student & Deliverable</th>
                <th className="p-4 font-semibold">Course</th>
                <th className="p-4 font-semibold">Submitted On</th>
                <th className="p-4 font-semibold">Status / Grade</th>
                <th className="p-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-muted-foreground text-xs">
                    No submissions found matching your current filter.
                  </td>
                </tr>
              ) : (
                filtered.map((sub) => {
                  const isGraded = sub.status === "graded";
                  const isPending = sub.status === "submitted";

                  return (
                    <tr key={sub.id} className="hover:bg-surface-muted/30 transition-colors">
                      <td className="p-4">
                        <div className="space-y-0.5">
                          <p className="font-semibold text-foreground">
                            {sub.student?.name ?? "Student"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {sub.assignment?.title ?? "Assignment"}
                          </p>
                        </div>
                      </td>

                      <td className="p-4 text-xs text-muted-foreground truncate max-w-[200px]">
                        {sub.course?.title ?? "Course"}
                      </td>

                      <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(sub.submittedAt).toLocaleDateString()}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {isGraded ? (
                          <Badge variant="secondary" className="text-[10px] bg-green-500/10 text-green-700 dark:text-green-400">
                            Grade: {sub.grade} / {sub.assignment?.points ?? 10}
                          </Badge>
                        ) : isPending ? (
                          <Badge variant="outline" className="text-[10px] text-amber-600 border-amber-300">
                            Needs Review
                          </Badge>
                        ) : (
                          <Badge variant="destructive" className="text-[10px]">
                            Returned
                          </Badge>
                        )}
                      </td>

                      <td className="p-4 text-right whitespace-nowrap">
                        <Link
                          href={`/instructor/submissions/${sub.id}`}
                          className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1 text-foreground"
                        >
                          <span>{isGraded ? "View Feedback" : "Review & Grade"}</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
