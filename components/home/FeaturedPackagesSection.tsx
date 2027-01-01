import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedPackages } from "@/lib/data/packages";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackageCard } from "@/components/events/PackageCard";

export function FeaturedPackagesSection() {
  const featuredPackages = getFeaturedPackages();

  return (
    <section id="featured-packages" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Curated Solutions"
            title="Featured Event Packages"
            description="Structured, customizable event packages across Egypt—each backed by dedicated project directors, vetted venues, and full production."
          />
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-3 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white shrink-0"
          >
            <span>View All Packages</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}
