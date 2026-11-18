import { useState } from "react";
import { CalendarDays, Clock, Layers } from "lucide-react";

import { classes, timetable } from "@/config/academy";
import { cn } from "@/lib/utils";
import { Editable } from "./Editable";

export function TimetableView({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<string>("All");
  const options = ["All", ...classes.map((c) => c.title)];
  const rows = timetable.filter((r) => filter === "All" || r.classLevel === filter);
  const visible = compact ? rows.slice(0, 6) : rows;

  return (
    <div className="reveal">
      <div role="group" aria-label="Filter by class" className="flex flex-wrap justify-center gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setFilter(o)}
            aria-pressed={filter === o}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              filter === o
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground/80 hover:border-primary/40 hover:text-primary",
            )}
          >
            {o}
          </button>
        ))}
      </div>

      {/* Desktop table */}
      <div className="mt-8 hidden overflow-hidden rounded-3xl border bg-card shadow-soft md:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Class timetable</caption>
          <thead className="bg-primary text-primary-foreground">
            <tr>
              <th scope="col" className="px-6 py-4 font-semibold">Class</th>
              <th scope="col" className="px-6 py-4 font-semibold">Batch</th>
              <th scope="col" className="px-6 py-4 font-semibold">Days</th>
              <th scope="col" className="px-6 py-4 font-semibold">Timing</th>
              <th scope="col" className="px-6 py-4 font-semibold">Subjects</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((r, i) => (
              <tr key={i} className="border-t transition-colors odd:bg-background hover:bg-gold-soft/60">
                <th scope="row" className="px-6 py-4 font-semibold text-primary">{r.classLevel}</th>
                <td className="px-6 py-4"><Editable value={r.batch} /></td>
                <td className="px-6 py-4"><Editable value={r.days} /></td>
                <td className="px-6 py-4"><Editable value={r.time} /></td>
                <td className="px-6 py-4 text-foreground/80"><Editable value={r.subjects} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="mt-8 grid gap-4 md:hidden">
        {visible.map((r, i) => (
          <li key={i} className="rounded-2xl border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-semibold text-primary">{r.classLevel}</p>
              <span className="text-xs"><Editable value={r.batch} /></span>
            </div>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex gap-2">
                <dt className="sr-only">Days</dt>
                <CalendarDays className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <dd><Editable value={r.days} /></dd>
              </div>
              <div className="flex gap-2">
                <dt className="sr-only">Timing</dt>
                <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <dd><Editable value={r.time} /></dd>
              </div>
              <div className="flex gap-2">
                <dt className="sr-only">Subjects</dt>
                <Layers className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <dd className="text-foreground/80"><Editable value={r.subjects} /></dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
