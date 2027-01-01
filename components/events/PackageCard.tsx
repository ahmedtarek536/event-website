import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Users, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { EventPackage } from "@/lib/types/events";
import { getCategoryBySlug } from "@/lib/data/categories";
import { getCityBySlug } from "@/lib/data/cities";

interface PackageCardProps {
  pkg: EventPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const category = getCategoryBySlug(pkg.categorySlug);
  const city = getCityBySlug(pkg.citySlug);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Cover Image */}
      <Link
        href={`/events/${pkg.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt"
      >
        <Image
          src={pkg.coverImage}
          alt={pkg.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-navy-dark/15 to-transparent" />

        {/* Top Badges */}
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy shadow-sm backdrop-blur-sm">
            {category?.name ?? pkg.eventType}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm ${
              pkg.availability === "Available"
                ? "bg-emerald-950/80 text-emerald-200 border border-emerald-400/30"
                : pkg.availability === "Limited Dates"
                  ? "bg-crimson/90 text-white"
                  : "bg-navy/85 text-slate-100"
            }`}
          >
            {pkg.availability}
          </span>
        </div>

        {/* Bottom Location Pill */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-medium text-white/95">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-crimson-soft" />
            {city?.name ?? pkg.citySlug}, Egypt
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-slate-200" />
            {pkg.guestCapacity}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex-1">
          <Link href={`/events/${pkg.slug}`} className="block">
            <h3 className="text-xl font-bold tracking-tight text-navy transition-colors group-hover:text-crimson">
              {pkg.title}
            </h3>
          </Link>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 line-clamp-2">
            {pkg.shortDescription}
          </p>

          {/* Key Services Preview */}
          <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-4">
            {pkg.services.slice(0, 3).map((service) => (
              <li
                key={service}
                className="flex items-start gap-2 text-xs text-slate-600"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-crimson mt-0.5" />
                <span className="line-clamp-1">{service}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer / Price & CTA */}
        <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
          <div>
            {pkg.startingPrice ? (
              <>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Starting From
                </span>
                <span className="text-base font-extrabold text-navy">
                  {pkg.startingPrice.toLocaleString()}{" "}
                  <span className="text-xs font-semibold text-slate-500">
                    {pkg.priceCurrency ?? "EGP"}
                  </span>
                </span>
              </>
            ) : (
              <>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Investment
                </span>
                <span className="text-sm font-bold text-navy">
                  Request a Quote
                </span>
              </>
            )}
          </div>

          <Link
            href={`/events/${pkg.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-crimson"
          >
            <span>Explore Package</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
