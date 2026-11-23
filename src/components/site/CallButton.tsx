import { Phone } from "lucide-react";
import { phoneLink } from "@/config/academy";

/** Floating call button for phones; hidden until a real phone number is added. */
export function CallButton() {
  const href = phoneLink();
  if (!href) return null;
  return (
    <a
      href={href}
      aria-label="Call Oasis Academy"
      className="fixed bottom-5 left-5 z-50 flex items-center justify-center rounded-full bg-primary p-4 text-primary-foreground shadow-lift sm:hidden"
    >
      <Phone className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
