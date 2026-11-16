"use client";

import { useState, useCallback } from "react";
import { Search, Filter, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/shared/course-card";
import {
  filterCourses,
  type FilterOptions,
  type Course,
  type Category,
} from "@/lib/mock-data";
import { Pagination } from "@/components/ui/pagination";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

type SortOptionValue = NonNullable<FilterOptions["sort"]>;

const SORT_OPTIONS: { id: SortOptionValue; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-low", label: "Price: Low to High" },
  { id: "price-high", label: "Price: High to Low" },
  { id: "rating", label: "Rating" },
];

interface CoursesFilterClientProps {
  initialCourses: Course[];
  initialTotal: number;
  categories: Category[];
  initialCategory?: string;
  initialQuery?: string;
}

export function CoursesFilterClient({
  categories,
  initialCategory = "",
  initialQuery = "",
}: CoursesFilterClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [level, setLevel] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<SortOptionValue>("featured");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const courses = filterCourses({
    search: query,
    category,
    level: level || undefined,
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    sort,
    page,
    pageSize: 12,
  });

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
  }, []);

  const handleClearFilters = () => {
    setQuery("");
    setCategory("");
    setLevel("");
    setMinPrice("");
    setMaxPrice("");
    setSort("featured");
    setPage(1);
  };

  const hasActiveFilters = Boolean(query || category || level || minPrice || maxPrice || sort !== "featured");

  return (
    <div className="space-y-6">
      {/* Top Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <form onSubmit={handleSearch} className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses by skill or title..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              className="pl-9 h-10 text-sm"
            />
          </div>
        </form>

        <div className="flex items-center gap-2">
          {/* Quick Sort Dropdown */}
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as SortOptionValue);
              setPage(1);
            }}
            className="h-10 rounded-md border border-input bg-background px-3 py-1 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Sort courses"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Filter Drawer Trigger */}
          <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="h-10 text-xs font-semibold gap-1.5">
                <Filter className="h-4 w-4" />
                Filters
                {hasActiveFilters && (
                  <span className="h-2 w-2 rounded-full bg-primary" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filter Courses</SheetTitle>
                <SheetClose />
              </SheetHeader>
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Categories
                  </h3>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setCategory((prev) => (prev === cat.slug ? "" : cat.slug));
                          setPage(1);
                        }}
                        className={cn(
                          "flex items-center justify-between w-full px-3 py-2 rounded-lg border text-xs text-left transition-colors",
                          category === cat.slug
                            ? "bg-primary border-primary text-primary-foreground font-semibold"
                            : "border-input bg-background hover:bg-muted text-foreground",
                        )}
                      >
                        <span>{cat.name}</span>
                        <span className="text-[10px] opacity-75">{cat.courseCount}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Difficulty Level
                  </h3>
                  <div className="space-y-1.5">
                    {LEVELS.map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          setLevel((prev) => (prev === lvl ? "" : lvl));
                          setPage(1);
                        }}
                        className={cn(
                          "flex w-full px-3 py-2 rounded-lg border text-xs text-left transition-colors",
                          level === lvl
                            ? "bg-primary border-primary text-primary-foreground font-semibold"
                            : "border-input bg-background hover:bg-muted text-foreground",
                        )}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Price Range (PKR)
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      type="number"
                      placeholder="Min (PKR)"
                      value={minPrice}
                      onChange={(e) => {
                        setMinPrice(e.target.value);
                        setPage(1);
                      }}
                      className="text-xs"
                    />
                    <Input
                      type="number"
                      placeholder="Max (PKR)"
                      value={maxPrice}
                      onChange={(e) => {
                        setMaxPrice(e.target.value);
                        setPage(1);
                      }}
                      className="text-xs"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button variant="outline" className="flex-1 text-xs" onClick={handleClearFilters}>
                    Clear all
                  </Button>
                  <Button className="flex-1 text-xs" onClick={() => setFiltersOpen(false)}>
                    Apply
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground font-medium">Active filters:</span>
          {query && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-muted border border-border text-foreground">
              Search: &quot;{query}&quot;
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {category && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-muted border border-border text-foreground">
              Category: {category}
              <button type="button" onClick={() => setCategory("")} aria-label="Clear category">
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {level && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-muted border border-border text-foreground">
              Level: {level}
              <button type="button" onClick={() => setLevel("")} aria-label="Clear level">
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          <button
            type="button"
            onClick={handleClearFilters}
            className="text-xs font-semibold text-primary hover:underline ml-1"
          >
            Reset all
          </button>
        </div>
      )}

      {/* Results Count Header */}
      <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
        <p>
          Showing <span className="font-semibold text-foreground">{courses.data.length}</span> of{" "}
          <span className="font-semibold text-foreground">{courses.total}</span> courses
        </p>
      </div>

      {/* Course Cards Grid */}
      {courses.data.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center rounded-xl border border-dashed border-input bg-card/50">
          <span className="text-3xl mb-2">🔍</span>
          <h3 className="text-base font-semibold text-foreground">No matching courses found</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm">
            We couldn&apos;t find any courses matching your current filter criteria.
          </p>
          <Button variant="outline" size="sm" className="mt-4" onClick={handleClearFilters}>
            Clear All Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.data.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {courses.totalPages > 1 && (
        <div className="mt-12 flex justify-center">
          <Pagination
            page={courses.page}
            totalPages={courses.totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
