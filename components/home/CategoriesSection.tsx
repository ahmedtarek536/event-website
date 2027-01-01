"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { EVENT_CATEGORIES } from "@/lib/data/categories";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CategoriesSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const offset = direction === "left" ? -520 : 520;
    container.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section id="categories" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our Expertise"
            title="Explore Event Categories"
            description="Scroll through the event types NCC Global Events plans and manages across Egypt."
          />

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2">
              <button type="button" onClick={() => scrollByAmount("left")} aria-label="Scroll categories left" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-white text-navy shadow-sm transition-colors hover:bg-navy hover:text-white">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => scrollByAmount("right")} aria-label="Scroll categories right" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-white text-navy shadow-sm transition-colors hover:bg-navy hover:text-white">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <Link href="/events" className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white px-4 py-2 text-xs font-bold text-navy shadow-sm transition-colors hover:border-crimson hover:text-crimson">
              <span>All Packages</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div ref={scrollContainerRef} className="mt-10 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {EVENT_CATEGORIES.map((category) => {
            return (
              <Link key={category.id} href={`/events?category=${category.slug}`} className="group relative flex w-[210px] sm:w-[230px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl bg-navy-dark aspect-[3/4.35] p-5 shadow-md transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson motion-reduce:transform-none">
                <Image src={category.coverImage} alt="" fill sizes="(min-width: 640px) 230px, 210px" className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none" />
                <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/20 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-dark/95 via-navy-dark/45 to-transparent" />
                <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/15 transition-colors group-hover:ring-gold/60" />
                <div className="relative z-10 flex justify-end">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/15 text-[10px] font-black tracking-tighter text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-navy">NCC</span>
                </div>
                <div className="relative z-10 pt-8">
                  <span className="mb-2 block h-0.5 w-7 rounded-full bg-gold" />
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-white/85">For</span>
                  <h3 className="mt-0.5 text-lg font-extrabold uppercase leading-tight tracking-tight text-white [text-shadow:0_1px_5px_rgba(0,0,0,0.35)]">{category.name}</h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
