"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bell, Menu, Search, Home } from "lucide-react";
import { SidebarNav } from "@/components/navigation/sidebar-nav";

interface DashboardShellProps {
  role: "student" | "instructor" | "admin";
  userName: string;
  userEmail: string;
  children: React.ReactNode;
  pageTitle: string;
  pageDescription?: string;
  breadcrumbs?: { label: string; href: string }[];
}

export function DashboardShell({
  role,
  userName,
  children,
  pageTitle,
  pageDescription,
  breadcrumbs,
}: Readonly<DashboardShellProps>) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <SidebarNav
        role={role}
        userName={userName}
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 border-b border-border bg-background flex items-center justify-between px-4 sm:px-6 z-10 shrink-0">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setIsMobileMenuOpen((o) => !o)}
              className="md:hidden p-2 text-muted-foreground hover:text-primary hover:bg-surface-muted rounded-md transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-semibold tracking-tight">{pageTitle}</h1>
              {pageDescription && (
                <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">
                  {pageDescription}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search..."
                className="h-9 w-40 md:w-60 pl-9 pr-3 text-sm border border-input rounded-md bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
            </div>
            <Link
              href={role === "student" ? "/student/notifications" : "#"}
              className="relative p-2 text-muted-foreground hover:text-primary hover:bg-surface-muted rounded-md transition-colors"
              aria-label="View notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary border-2 border-background" />
            </Link>
            <div className="flex items-center gap-2 pl-3 border-l border-border">
              <div className="hidden lg:block text-right">
                <p className="text-sm font-medium leading-none">{userName}</p>
                <p className="text-xs text-muted-foreground capitalize mt-0.5">{role}</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center text-white font-medium text-sm shrink-0 shadow-sm">
                {userName.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Breadcrumb */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="px-4 sm:px-6 py-2.5 bg-surface-muted/50 border-b border-border shrink-0">
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground overflow-x-auto whitespace-nowrap">
              <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <Home className="h-3 w-3" />
                <span>Home</span>
              </Link>
              {breadcrumbs.map((b, i) => {
                const isLast = i === breadcrumbs.length - 1;
                return (
                  <React.Fragment key={`${b.label}-${i}`}>
                    <span>/</span>
                    {isLast || !b.href ? (
                      <span className="text-foreground font-medium">{b.label}</span>
                    ) : (
                      <Link href={b.href} className="hover:text-primary transition-colors">
                        {b.label}
                      </Link>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
