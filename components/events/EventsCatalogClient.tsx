"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X, ArrowRight } from "lucide-react";
import { EVENT_PACKAGES } from "@/lib/data/packages";
import { EVENT_CATEGORIES } from "@/lib/data/categories";
import { CITIES } from "@/lib/data/cities";
import { PackageCard } from "@/components/events/PackageCard";

type SortOption = "featured" | "price-asc" | "price-desc" | "title";

export function EventsCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const selectedCategory = searchParams.get("category") ?? "";
  const selectedCity = searchParams.get("city") ?? "";
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const updateUrlParams = (category: string, city: string) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (city) params.set("city", city);
    const qs = params.toString();
    router.replace(`/events${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  const handleCategoryChange = (value: string) => {
    updateUrlParams(value, selectedCity);
  };

  const handleCityChange = (value: string) => {
    updateUrlParams(selectedCategory, value);
  };

  const handleReset = () => {
    setSearchQuery("");
    setSortBy("featured");
    router.replace("/events", { scroll: false });
  };

  const filteredPackages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = EVENT_PACKAGES.filter((pkg) => {
      if (selectedCategory && pkg.categorySlug !== selectedCategory) {
        return false;
      }
      if (selectedCity && pkg.citySlug !== selectedCity) {
        return false;
      }
      if (query) {
        const haystack = [
          pkg.title,
          pkg.shortDescription,
          pkg.location,
          pkg.eventType,
          ...pkg.services,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "featured") {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return 0;
      }
      if (sortBy === "price-asc") {
        return (a.startingPrice ?? Number.MAX_SAFE_INTEGER) -
          (b.startingPrice ?? Number.MAX_SAFE_INTEGER);
      }
      if (sortBy === "price-desc") {
        return (b.startingPrice ?? 0) - (a.startingPrice ?? 0);
      }
      return a.title.localeCompare(b.title);
    });
  }, [selectedCategory, selectedCity, searchQuery, sortBy]);

  const hasActiveFilters = Boolean(
    selectedCategory || selectedCity || searchQuery.trim()
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-border-subtle bg-white p-5 shadow-sm sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Search Input */}
          <div className="md:col-span-4 relative">
            <label htmlFor="package-search" className="sr-only">
              Search event packages
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="package-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search packages, services, or venues..."
              className="w-full rounded-xl border border-border-subtle bg-surface py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-navy/20"
            />
          </div>

          {/* Category Filter */}
          <div className="md:col-span-3">
            <label htmlFor="filter-category" className="sr-only">
              Filter by category
            </label>
            <select
              id="filter-category"
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
            >
              <option value="">All Event Categories</option>
              {EVENT_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* City Filter */}
          <div className="md:col-span-3">
            <label htmlFor="filter-city" className="sr-only">
              Filter by city
            </label>
            <select
              id="filter-city"
              value={selectedCity}
              onChange={(e) => handleCityChange(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
            >
              <option value="">All Cities in Egypt</option>
              {CITIES.map((city) => (
                <option key={city.id} value={city.slug}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-2">
            <label htmlFor="sort-packages" className="sr-only">
              Sort packages
            </label>
            <select
              id="sort-packages"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-navy/20"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="title">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Active Filter Summary */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <SlidersHorizontal className="h-3.5 w-3.5 text-navy" />
            <span>
              Showing <strong className="text-navy">{filteredPackages.length}</strong>{" "}
              {filteredPackages.length === 1 ? "package" : "packages"}
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg bg-crimson-soft px-3 py-1 font-bold text-crimson transition-colors hover:bg-crimson hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filteredPackages.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl border border-border-subtle bg-white p-12 text-center shadow-sm">
          <h2 className="text-xl font-extrabold text-navy">
            No matching packages found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            We couldn&apos;t find a pre-built package matching that exact
            filter combination—however, NCC organizes custom events across all
            Egyptian cities.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center rounded-xl border border-border-subtle bg-surface px-5 py-3 text-sm font-bold text-navy hover:bg-surface-alt"
            >
              Show All Packages
            </button>
            <Link
              href="/contact#inquiry-form"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-crimson px-6 py-3 text-sm font-bold text-white hover:bg-crimson-hover"
            >
              <span>Request a Custom Event</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
