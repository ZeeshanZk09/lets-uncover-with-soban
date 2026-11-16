"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Download,
  Users,
  GraduationCap,
  Calendar,
  ChevronLeft,
  Mail,
  CheckCircle2,
} from "lucide-react";
import type { Course, User, Enrollment } from "@/types";
import { Badge } from "@/components/ui/badge";

interface StudentWithEnrollment {
  student: User;
  enrollment: Enrollment;
}

interface CourseStudentsClientProps {
  course: Course;
  studentsWithEnrollments: StudentWithEnrollment[];
}

export function CourseStudentsClient({
  course,
  studentsWithEnrollments,
}: Readonly<CourseStudentsClientProps>) {
  const [search, setSearch] = useState("");

  const filtered = studentsWithEnrollments.filter((item) => {
    return (
      search === "" ||
      item.student.name.toLowerCase().includes(search.toLowerCase()) ||
      item.student.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleExport = () => {
    alert("Exporting enrolled students roster as CSV...");
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="bg-surface rounded-xl border border-border p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search students by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="px-3 py-2 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1.5 text-foreground"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Roster CSV</span>
          </button>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="p-4 font-semibold">Student</th>
                <th className="p-4 font-semibold">Enrolled Date</th>
                <th className="p-4 font-semibold">Curriculum Progress</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-muted-foreground text-xs">
                    No matching students found in this course roster.
                  </td>
                </tr>
              ) : (
                filtered.map(({ student, enrollment }) => {
                  const isCompleted = enrollment.progress >= 100 || enrollment.status === "completed";
                  return (
                    <tr key={student.id} className="hover:bg-surface-muted/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">
                            {student.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{student.name}</p>
                            <p className="text-xs text-muted-foreground">{student.email}</p>
                          </div>
                        </div>
                      </td>

                      <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(enrollment.enrolledAt).toLocaleDateString()}
                      </td>

                      <td className="p-4">
                        <div className="space-y-1 w-32">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-foreground">
                              {enrollment.progress}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-surface-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${enrollment.progress}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        <Badge
                          variant={isCompleted ? "secondary" : "outline"}
                          className="text-[10px]"
                        >
                          {isCompleted ? "Completed" : "Active Learner"}
                        </Badge>
                      </td>

                      <td className="p-4 text-right whitespace-nowrap">
                        <a
                          href={`mailto:${student.email}`}
                          className="p-1.5 text-muted-foreground hover:text-primary transition-colors inline-block"
                          title="Email student"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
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
