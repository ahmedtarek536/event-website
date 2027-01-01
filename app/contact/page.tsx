import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
  LinkedinIcon,
} from "@/components/ui/SocialIcons";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/data/site";
import { ContactFormWrapper } from "@/components/forms/ContactFormWrapper";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact NCC Global Events to plan your corporate conference, wedding, festival, sports tournament, or private celebration in Egypt.",
};

export default function ContactPage() {
  return (
    <div className="bg-surface min-h-screen pb-20">
      {/* Header */}
      <section className="bg-navy-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
            Get In Touch
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Let&apos;s Plan Your Next Event
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Reach out to our Cairo-based planning team for custom proposals,
            package inquiries, venue recommendations, or wedding consultations.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div
        id="inquiry-form"
        className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Contact Info Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="ui-card space-y-6 p-6 sm:p-7">
              <div>
                <h2 className="text-lg font-extrabold text-navy">
                  Direct Contact Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Placeholder contact details until official company channels
                  are finalized.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-crimson-soft p-2 text-crimson">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Phone
                    </p>
                    <p className="font-semibold text-navy">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-crimson-soft p-2 text-crimson">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="font-semibold text-navy hover:text-crimson break-all"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-crimson-soft p-2 text-crimson">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="font-semibold text-navy">
                      {SITE_CONFIG.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-crimson-soft p-2 text-crimson">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Working Hours
                    </p>
                    <p className="font-semibold text-navy">
                      {SITE_CONFIG.contact.workingHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-border-subtle pt-5 space-y-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="rounded-lg border border-border-subtle p-2.5 text-navy hover:bg-surface-alt"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="rounded-lg border border-border-subtle p-2.5 text-navy hover:bg-surface-alt"
                  >
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="rounded-lg border border-border-subtle p-2.5 text-navy hover:bg-surface-alt"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Form */}
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="h-[520px] animate-pulse rounded-2xl bg-slate-200" />
              }
            >
              <ContactFormWrapper />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
