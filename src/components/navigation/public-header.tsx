"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { ROUTES } from "@/lib/constants";

const NAV_LINKS = [
  { name: "Courses", href: ROUTES.public.courses },
  { name: "Instructors", href: ROUTES.public.instructors },
  { name: "Success Stories", href: ROUTES.public.successStories },
  { name: "Blog", href: ROUTES.public.blog },
  { name: "About", href: ROUTES.public.about },
  { name: "Contact", href: ROUTES.public.contact },
];

export function PublicHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky z-40 top-0 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 ">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Logo height={280} width={1000} className="h-12 w-auto" />
          </Link>
        </div>

        <nav className="hidden md:flex flex-1 items-center text-sm font-medium">
          <div className="mx-auto flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link href={ROUTES.public.courses}>
              <Button variant="outline" size="sm" className="px-3">
                Explore Courses
              </Button>
            </Link>
            <Link href={ROUTES.auth.login}>
              <Button size="sm" className="px-4">
                Sign in
              </Button>
            </Link>
          </div>
        </nav>

        <div className="flex justify-end items-center gap-2">
          <button
            className="md:hidden text-muted-foreground hover:text-primary"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
          <Link
            href={ROUTES.auth.login}
            className="md:hidden text-muted-foreground hover:text-primary"
            aria-label="Sign in"
          >
            <User className="h-5 w-5" />
          </Link>
          <button onClick={() => setIsOpen((o) => !o)} className="md:hidden" aria-label="Open menu">
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          className="md:hidden fixed inset-x-0 top-16 border-b border-border bg-background shadow-lg z-40"
          role="navigation"
          aria-label="Mobile menu"
        >
          <div className="px-4 py-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-surface-muted hover:text-primary rounded-lg transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-border">
              <Link
                href={ROUTES.public.courses}
                onClick={() => setIsOpen(false)}
                className="block w-full px-4 py-3 text-sm font-medium text-primary bg-surface-muted rounded-lg"
              >
                Explore Courses
              </Link>
              <Link
                href={ROUTES.auth.login}
                onClick={() => setIsOpen(false)}
                className="block mt-2 w-full px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-surface-muted rounded-lg transition-colors"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
