"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Play,
  BookOpen,
  GraduationCap,
  Users,
  CreditCard,
  Settings,
  FileText,
  Shield,
  ClipboardList,
  CheckCircle2,
  BarChart3,
  LogOut,
  X as XIcon,
  Globe,
  Bell,
  StickyNote,
  DollarSign,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: number | string;
}

interface SidebarNavProps {
  role: "student" | "instructor" | "admin";
  userName: string;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

const STUDENT_NAV: NavItem[] = [
  { title: "Dashboard", href: "/student", icon: LayoutDashboard },
  { title: "My Courses", href: "/student/courses", icon: BookOpen },
  { title: "Continue Learning", href: "/student/courses", icon: Play },
  { title: "Quizzes", href: "/student/quizzes", icon: ClipboardList },
  { title: "Assignments", href: "/student/assignments", icon: FileText },
  { title: "Certificates", href: "/student/certificates", icon: GraduationCap },
  { title: "Notes", href: "/student/notes", icon: StickyNote },
  { title: "Notifications", href: "/student/notifications", icon: Bell },
  { title: "Profile", href: "/student/profile", icon: Users },
  { title: "Settings", href: "/student/settings", icon: Settings },
];

const INSTRUCTOR_NAV: NavItem[] = [
  { title: "Dashboard", href: "/instructor", icon: LayoutDashboard },
  { title: "Courses", href: "/instructor/courses", icon: BookOpen },
  { title: "Quizzes", href: "/instructor/quizzes", icon: ClipboardList },
  { title: "Assignments", href: "/instructor/assignments", icon: FileText },
  { title: "Submissions", href: "/instructor/submissions", icon: CheckCircle2 },
  { title: "Earnings", href: "/instructor/earnings", icon: DollarSign },
  { title: "Profile", href: "/instructor/profile", icon: Users },
  { title: "Settings", href: "/instructor/settings", icon: Settings },
];

const ADMIN_NAV: NavItem[] = [
  { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { title: "CMS Workspace", href: "/admin/cms", icon: Globe },
  { title: "Students", href: "/admin/students", icon: Users },
  { title: "Instructors", href: "/admin/instructors", icon: Shield },
  { title: "Applications", href: "/admin/instructor-applications", icon: ClipboardList },
  { title: "Courses", href: "/admin/courses", icon: BookOpen },
  { title: "Categories", href: "/admin/categories", icon: BarChart3 },
  { title: "Orders", href: "/admin/orders", icon: CreditCard },
  { title: "Payments", href: "/admin/payments", icon: CreditCard },
  { title: "Reviews", href: "/admin/reviews", icon: CheckCircle2 },
  { title: "Testimonials", href: "/admin/testimonials", icon: GraduationCap },
  { title: "Blog", href: "/admin/blog", icon: FileText },
  { title: "Coupons", href: "/admin/coupons", icon: DollarSign },
  { title: "Reports", href: "/admin/reports", icon: BarChart3 },
  { title: "Settings", href: "/admin/settings", icon: Settings },
];

export function SidebarNav({
  role,
  userName,
  isMobileOpen = false,
  onMobileClose,
}: SidebarNavProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const items =
    role === "student" ? STUDENT_NAV : role === "instructor" ? INSTRUCTOR_NAV : ADMIN_NAV;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && onMobileClose) {
        onMobileClose();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [onMobileClose]);

  const checkIsActive = (href: string) => {
    if (!pathname) return false;
    if (href === "/admin" || href === "/student" || href === "/instructor") {
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "left-0 top-16 h-[calc(100vh-4rem)] w-64 border-r border-border bg-background hidden md:flex flex-col transition-all duration-300 z-30 shrink-0",
          isCollapsed && "w-16"
        )}
      >
        <div className="flex items-center justify-between h-14 px-4 border-b border-border">
          <div className="flex items-center gap-2 min-w-0">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-xs">{userName.charAt(0)}</span>
            </div>
            {!isCollapsed && <span className="font-semibold text-sm truncate">{userName}</span>}
          </div>
          <button
            onClick={() => setIsCollapsed((c) => !c)}
            className="p-1.5 text-muted-foreground hover:text-primary rounded-md hover:bg-surface-muted transition-colors"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <BarChart3 className="h-4 w-4 rotate-90" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
          {items.map((item) => {
            const isActive = checkIsActive(item.href);
            return (
              <Link
                key={item.title}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                    : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                )}
                title={isCollapsed ? item.title : undefined}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {!isCollapsed && <span>{item.title}</span>}
                {item.badge && !isCollapsed && (
                  <span className="ml-auto h-5 min-w-[20px] px-1.5 rounded-full bg-primary/20 text-primary text-[10px] font-semibold flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border">
          <Link
            href="/login"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
            title={isCollapsed ? "Sign out" : undefined}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span>Sign out</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile drawer panel */}
      {isMobileOpen && (
        <div className="fixed left-0 top-0 bottom-0 w-72 border-r border-border bg-background flex flex-col z-50 shadow-2xl md:hidden">
          <div className="flex items-center justify-between h-16 px-4 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-xs">{userName.charAt(0)}</span>
              </div>
              <span className="font-semibold text-sm truncate">{userName}</span>
            </div>
            <button
              onClick={onMobileClose}
              className="p-2 text-muted-foreground hover:text-primary rounded-md"
              aria-label="Close menu"
            >
              <XIcon className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            {items.map((item) => {
              const isActive = checkIsActive(item.href);
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={onMobileClose}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground font-semibold"
                      : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span>{item.title}</span>
                  {item.badge && (
                    <span className="ml-auto h-5 min-w-[20px] px-1.5 rounded-full bg-primary/20 text-primary text-[10px] font-semibold flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="p-4 border-t border-border">
            <Link
              href="/login"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span>Sign out</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
