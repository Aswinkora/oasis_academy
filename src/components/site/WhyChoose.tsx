import { CalendarCheck, ClipboardCheck, HelpCircle, Lightbulb, LineChart, UserRound } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const features = [
  {
    icon: UserRound,
    title: "Individual attention",
    text: "Small batches so every student is seen, heard and guided at their own pace.",
  },
  {
    icon: Lightbulb,
    title: "Concept-based learning",
    text: "We teach the 'why' behind every topic, so understanding lasts beyond the exam.",
  },
  {
    icon: ClipboardCheck,
    title: "Regular tests",
    text: "Chapter-wise and monthly tests help students practise and track their growth.",
  },
  {
    icon: CalendarCheck,
    title: "Revision sessions",
    text: "Planned revision before exams so the full syllabus feels familiar and manageable.",
  },
  {
    icon: HelpCircle,
    title: "Doubt-clearing support",
    text: "Dedicated time to ask questions freely and clear doubts one-to-one.",
  },
  {
    icon: LineChart,
    title: "Progress monitoring",
    text: "Parents stay informed about test results, attendance and areas to improve.",
  },
];

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-gradient-navy py-20 text-primary-foreground sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Why choose us"
          title="Why parents choose Oasis Academy"
          description="Everything we do is designed to help students understand deeply, practise consistently and feel confident."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="reveal group rounded-3xl border border-primary-foreground/10 bg-primary-foreground/5 p-7 backdrop-blur-sm transition-colors hover:border-gold/50 hover:bg-primary-foreground/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-gold text-gold-foreground shadow-gold transition-transform group-hover:-rotate-6">
                <f.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
