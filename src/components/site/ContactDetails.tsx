import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { academy, isPlaceholder, whatsappLink } from "@/config/academy";
import { Editable } from "./Editable";

export function ContactDetails() {
  const c = academy.contact;
  const items = [
    { icon: MapPin, label: "Address", value: c.address },
    {
      icon: Phone,
      label: "Phone",
      value: c.phone,
      href: isPlaceholder(c.phone) ? undefined : `tel:${c.phone.replace(/[^0-9+]/g, "")}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: c.whatsappDisplay,
      href: c.whatsappNumber ? whatsappLink() : undefined,
    },
    {
      icon: Mail,
      label: "Email",
      value: c.email,
      href: isPlaceholder(c.email) ? undefined : `mailto:${c.email}`,
    },
  ];

  return (
    <div className="space-y-4">
      {items.map((it) => (
        <div key={it.label} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-soft">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-primary">
            <it.icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{it.label}</p>
            {it.href ? (
              <a href={it.href} className="mt-1 block font-medium text-primary hover:underline">
                {it.value}
              </a>
            ) : (
              <p className="mt-1 font-medium text-foreground">
                <Editable value={it.value} />
              </p>
            )}
          </div>
        </div>
      ))}

      <div className="flex gap-4 rounded-2xl border bg-card p-5 shadow-soft">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-primary">
          <Clock className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Opening hours</p>
          <dl className="mt-2 space-y-1.5 text-sm">
            {c.openingHours.map((h, i) => (
              <div key={i} className="flex flex-wrap justify-between gap-x-4">
                <dt className="font-medium"><Editable value={h.days} /></dt>
                <dd><Editable value={h.time} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

export function MapEmbed() {
  const q = academy.contact.mapQuery;
  if (!q) {
    return (
      <div className="flex h-full min-h-80 flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-gold/60 bg-secondary p-8 text-center">
        <MapPin className="h-10 w-10 text-gold" aria-hidden="true" />
        <p className="font-display text-xl font-semibold text-primary">Google Map location</p>
        <p className="max-w-xs text-sm text-muted-foreground">
          The academy's map will appear here once the location is added.
        </p>
      </div>
    );
  }
  return (
    <iframe
      title="Oasis Academy location on Google Maps"
      src={`https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`}
      className="h-full min-h-80 w-full rounded-3xl border shadow-soft"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
