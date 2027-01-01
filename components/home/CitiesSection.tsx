import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CITIES } from "@/lib/data/cities";
import { getPackageCountByCity } from "@/lib/data/packages";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CitiesSection() {
  return (
    <section id="cities" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Where We Operate"
            title="Popular Cities in Egypt"
            description="Explore event capabilities and curated packages across Egypt's premier business hubs, coastal resorts, and university cities."
          />
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-crimson shrink-0"
          >
            <span>Explore All Cities</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CITIES.map((city) => {
            const count = getPackageCountByCity(city.slug);

            return (
              <Link
                key={city.id}
                href={`/events?city=${city.slug}`}
                className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl bg-navy-dark p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Image
                  src={city.coverImage}
                  alt={`${city.name}, Egypt event venues`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/30 to-transparent" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    {count > 0
                      ? `${count} ${count === 1 ? "Package" : "Packages"}`
                      : "Custom Events"}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-crimson">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="relative z-10">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-200/90">
                    {city.region}
                  </p>
                  <h3 className="mt-0.5 flex items-center gap-1.5 text-xl font-extrabold text-white">
                    <MapPin className="h-4 w-4 text-crimson-soft shrink-0" />
                    <span>{city.name}</span>
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
