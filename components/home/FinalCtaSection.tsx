import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/data/site";
import { NccLogo } from "@/components/brand/NccLogo";

export function FinalCtaSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-16 text-center text-white shadow-2xl sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-crimson/25 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            {/* Centered Signature Logo Crest */}
            <div className="mb-8 flex items-center justify-center gap-5">
              <span
                aria-hidden="true"
                className="hidden h-px w-16 bg-gradient-to-r from-transparent to-white/30 sm:block"
              />
              <NccLogo variant="dark" />
              <span
                aria-hidden="true"
                className="hidden h-px w-16 bg-gradient-to-l from-transparent to-white/30 sm:block"
              />
            </div>

            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-slate-200">
              Start Your Consultation
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s Create Something Unforgettable.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Whether you are organizing an executive summit in Cairo, a sports
              tournament in Alexandria, or a wedding on the Nile—our team is
              ready to plan and manage every detail.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link
                href="/contact#inquiry-form"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-crimson px-8 py-4 text-sm font-bold text-white shadow-lg transition-all hover:bg-crimson-hover hover:-translate-y-0.5"
              >
                <span>Plan Your Event Today</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-emerald-300" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
