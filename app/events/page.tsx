import React, { Suspense } from "react";
import type { Metadata } from "next";
import { EventsCatalogClient } from "@/components/events/EventsCatalogClient";

export const metadata: Metadata = {
  title: "Event Packages & Services",
  description:
    "Explore customizable corporate, sports, wedding, graduation, cultural, and entertainment event packages across Cairo, Alexandria, Giza, and the Red Sea.",
};

function CatalogSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-24 animate-pulse rounded-2xl bg-slate-200" />
      <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="h-96 animate-pulse rounded-2xl bg-slate-200"
          />
        ))}
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Page Header */}
      <section className="bg-navy-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
            Events &amp; Packages
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Curated Event Packages Across Egypt
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Filter by event category, Egyptian city, or search specific
            services. Every package can be tailored to your guest count, venue,
            and production requirements.
          </p>
        </div>
      </section>

      <Suspense fallback={<CatalogSkeleton />}>
        <EventsCatalogClient />
      </Suspense>
    </div>
  );
}
