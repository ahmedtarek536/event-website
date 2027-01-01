import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, MapPin, ShieldCheck } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-dark text-white">
      {/* Background Image with Refined Editorial Scrim */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-ncc-sunset-hd.webp"
          alt="NCC Global Events outdoor gala stage overlooking the Giza pyramids at dusk"
          fill
          priority
          unoptimized
          className="object-cover object-[70%_center] lg:object-center"
        />
        {/* Keep text legible while preserving the stage and skyline. */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/75 via-navy-dark/35 to-transparent max-lg:from-navy-dark/80 max-lg:via-navy-dark/55 max-lg:to-navy-dark/25" />
        {/* Subtle bottom anchor for credibility strip */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-navy-dark/75 via-navy-dark/25 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-crimson" />
            <span>Egypt&apos;s Premier Event Planning &amp; Management Partner</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Events Engineered for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300">
              Lasting Impact.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            From flagship corporate summits in Cairo and championship tournaments
            in Alexandria to timeless Nile-side weddings and Red Sea festivals—NCC
            Global Events plans, designs, and executes every detail with
            disciplined precision.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              href="/contact#inquiry-form"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-crimson px-7 py-4 text-sm font-bold text-white shadow-lg shadow-crimson/25 transition-all hover:bg-crimson-hover hover:-translate-y-0.5"
            >
              <span>Plan Your Event</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/events"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/20"
            >
              <span>Explore Our Events</span>
            </Link>
          </div>

          {/* Credibility Strip (Qualitative, no invented metrics) */}
          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-white/10 p-2 text-white">
                <ShieldCheck className="h-5 w-5 text-crimson-soft" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  End-to-End Execution
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  Concept, production, staging &amp; live operations
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-white/10 p-2 text-white">
                <MapPin className="h-5 w-5 text-crimson-soft" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Nationwide Across Egypt
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  Cairo, Giza, Alexandria, Red Sea &amp; Delta
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-white/10 p-2 text-white">
                <Compass className="h-5 w-5 text-crimson-soft" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Tailored Proposals
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  Custom packages built around your goals
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
