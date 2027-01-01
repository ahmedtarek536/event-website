import React from "react";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Feedback"
          title="Trusted Experiences Across Egypt"
          description="Structured client review format ready for verified testimonials—reflecting the industries and celebrations NCC serves."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-0.5 text-amber-500"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-slate-300" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.review}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-border-subtle pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-extrabold text-white">
                  {item.avatarInitials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-navy">
                    {item.customerName}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {item.eventCategory} • {item.city}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
