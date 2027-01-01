"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/data/site";
import { formatInquiryForWhatsApp } from "@/lib/services/inquiries";
import type { InquiryPayload } from "@/lib/types/events";

interface PackageInquiryFormProps {
  slug: string;
  title: string;
  category: string;
  city: string;
}

const inputStyle = "mt-1.5 w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-sm text-navy outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/20";
const labelStyle = "block text-sm font-semibold text-navy";

export function PackageInquiryForm({ slug, title, category, city }: PackageInquiryFormProps) {
  const [summary, setSummary] = useState<InquiryPayload | null>(null);
  const [draft, setDraft] = useState<InquiryPayload | null>(null);

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const request: InquiryPayload = {
      inquiryType: "package",
      packageSlug: slug,
      packageTitle: title,
      eventCategory: category,
      preferredCity: city,
      fullName: value("name"),
      email: value("email"),
      phone: value("phone"),
      eventDate: value("date") || undefined,
      estimatedGuests: value("guests") || undefined,
      message: value("message"),
    };
    setDraft(request);
    setSummary(request);
  }

  if (summary) {
    const text = formatInquiryForWhatsApp(summary);
    const emailUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(`Package request: ${title}`)}&body=${encodeURIComponent(text)}`;
    return (
      <section id="request" className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm sm:p-8">
        <CheckCircle2 className="h-8 w-8 text-crimson" />
        <h2 className="mt-4 text-2xl font-extrabold text-navy">Your request is ready</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Choose WhatsApp or email to send your package details to our team.
        </p>
        <div className="mt-5 grid gap-3">
          <a href={buildWhatsAppUrl(text)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white hover:bg-navy-light">
            <MessageCircle className="h-4 w-4" /> Send on WhatsApp
          </a>
          <a href={emailUrl} className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle px-4 py-3 text-sm font-bold text-navy hover:bg-surface">
            <Mail className="h-4 w-4" /> Send by email
          </a>
          <button type="button" onClick={() => setSummary(null)} className="py-2 text-sm font-semibold text-crimson hover:underline">
            Edit request
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="request" className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm sm:p-8">
      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-crimson">
        <Send className="h-4 w-4" /> Package inquiry
      </span>
      <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-navy">Request a tailored quote</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Share your contact details and a few event details. Your selected package is already included.
      </p>
      <form onSubmit={prepareRequest} className="mt-6 space-y-4">
        <label className={labelStyle}>Full name
          <input className={inputStyle} name="name" autoComplete="name" placeholder="Your name" defaultValue={draft?.fullName} required minLength={2} />
        </label>
        <label className={labelStyle}>Email address
          <input className={inputStyle} name="email" type="email" autoComplete="email" placeholder="you@example.com" defaultValue={draft?.email} required />
        </label>
        <label className={labelStyle}>Phone / WhatsApp
          <input className={inputStyle} name="phone" type="tel" autoComplete="tel" placeholder="+20 ..." defaultValue={draft?.phone} required minLength={7} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelStyle}>Event date <span className="font-normal text-slate-500">(optional)</span>
            <input className={inputStyle} name="date" type="date" defaultValue={draft?.eventDate} />
          </label>
          <label className={labelStyle}>Guests <span className="font-normal text-slate-500">(optional)</span>
            <input className={inputStyle} name="guests" type="number" min="1" placeholder="Estimated count" defaultValue={draft?.estimatedGuests} />
          </label>
        </div>
        <label className={labelStyle}>Additional details <span className="font-normal text-slate-500">(optional)</span>
          <textarea className={inputStyle} name="message" rows={3} placeholder="Tell us anything else we should know" defaultValue={draft?.message} />
        </label>
        <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crimson px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-crimson-hover">
          Prepare quote request <ArrowRight className="h-4 w-4" />
        </button>
        <p className="text-center text-xs leading-relaxed text-slate-500">You can send your prepared request by WhatsApp or email.</p>
      </form>
    </section>
  );
}
