import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";

import { academy } from "@/config/academy";
import { Editable } from "./Editable";
import { LogoMark } from "./Logo";
import { navLinks } from "./nav";

const socialIcons = { Facebook, Instagram, YouTube: Youtube } as const;

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <LogoMark />
            <span className="font-display text-xl font-semibold tracking-wide">OASIS ACADEMY</span>
          </div>
          <p className="font-display text-lg text-gold">{academy.tagline}</p>
          <p className="text-sm leading-relaxed text-primary-foreground/70">
            Tuition for Classes 5 to 10 with concept-based teaching, regular tests and personal attention.
          </p>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-gold">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-sm text-primary-foreground/75 transition-colors hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/admission" className="text-sm text-primary-foreground/75 transition-colors hover:text-gold">
                Admission Enquiry
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-gold">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <Editable value={academy.contact.address} className="text-primary-foreground/80" />
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <Editable value={academy.contact.phone} className="text-primary-foreground/80" />
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <Editable value={academy.contact.email} className="text-primary-foreground/80" />
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-gold">Follow us</h2>
          <ul className="mt-4 flex gap-3">
            {academy.social.map((s) => {
              const Icon = socialIcons[s.label as keyof typeof socialIcons];
              return (
                <li key={s.label}>
                  <a
                    href={s.href || "#"}
                    target={s.href ? "_blank" : undefined}
                    rel={s.href ? "noopener noreferrer" : undefined}
                    aria-label={s.href ? s.label : `${s.label} (link coming soon)`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground/80 transition-colors hover:border-gold hover:bg-gold hover:text-gold-foreground"
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : s.label[0]}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs text-primary-foreground/50">Add your social media links in the academy details.</p>
        </div>
      </div>
      <div className="relative border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-primary-foreground/55 sm:flex-row sm:px-6 lg:px-8">
          <p>© {year} Oasis Academy. All rights reserved.</p>
          <p>Classes 5 · 6 · 7 · 8 · 9 · 10</p>
        </div>
      </div>
    </footer>
  );
}
