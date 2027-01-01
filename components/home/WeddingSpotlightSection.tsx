import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Heart } from "lucide-react";

const WEDDING_HIGHLIGHTS = [
  "Full Wedding Planning & Budget Stewardship",
  "Nile Ballroom, Palace & Coastal Venue Selection",
  "Custom Kosha, Stage Design & Floral Architecture",
  "Photography, Cinema, Entertainment & Catering",
  "VIP Guest RSVP & Full Wedding-Day Coordination",
];

export function WeddingSpotlightSection() {
  return (
    <section className="relative overflow-hidden bg-navy-dark py-20 text-white sm:py-28">
      {/* Subtle Architectural Glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-crimson/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/wedding-luxury.jpg"
                  alt="Luxury wedding reception designed by NCC Global Events"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-navy-dark/80 p-4 backdrop-blur-md">
                <p className="font-serif text-lg italic text-gold">
                  &ldquo;Timeless Egyptian elegance, orchestrated with effortless calm.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right Copy & CTA */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold">
              <Heart className="h-3.5 w-3.5" />
              <span>NCC Weddings &amp; Celebrations</span>
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Bespoke Weddings{" "}
              <span className="font-serif italic font-semibold text-gold">
                Crafted Around You
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Your wedding deserves undivided attention and architectural
              beauty. NCC Global Events manages the entire wedding journey—from
              scouting iconic Cairo ballrooms and Red Sea resorts to designing
              floral stages and coordinating every ceremonial moment.
            </p>

            <ul className="mt-7 space-y-3">
              {WEDDING_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
              <Link
                href="/wedding-planning"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-crimson px-7 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-crimson-hover"
              >
                <span>Plan Your Dream Wedding</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/wedding-planning#wedding-inquiry"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/5 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white/15"
              >
                Request Wedding Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
