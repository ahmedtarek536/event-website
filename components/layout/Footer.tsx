import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";
import { NccLogo } from "@/components/brand/NccLogo";
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from "@/lib/data/site";
import { EVENT_CATEGORIES } from "@/lib/data/categories";

export function Footer() {
  const featuredCategories = EVENT_CATEGORIES.slice(0, 6);

  return (
    <footer className="bg-navy-dark text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="NCC Global Events">
              <NccLogo variant="dark" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-sm">
              NCC Global Events is a premier event planning, coordination, and
              management company in Egypt—delivering executive conferences,
              weddings, festivals, sports tournaments, and bespoke celebrations.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600/20 border border-emerald-500/30 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-600/30"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Concierge</span>
              </a>
              <div className="flex items-center gap-2">
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-lg bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="rounded-lg bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="rounded-lg bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <YoutubeIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#customize-event"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Customize Your Event
                </Link>
              </li>
            </ul>
          </div>

          {/* Event Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Event Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {featuredCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/events?category=${cat.slug}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/wedding-planning"
                  className="font-medium text-gold transition-colors hover:text-white"
                >
                  Luxury Wedding Planning →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Contact Egypt Offices
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-crimson shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-crimson shrink-0 mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-crimson shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} NCC Global Events. All rights reserved.
          </p>
          <p>
            Event Planning &amp; Management across Cairo, Giza, Alexandria &amp; the Red Sea.
          </p>
        </div>
      </div>
    </footer>
  );
}
