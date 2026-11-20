import { CalendarCheck, ClipboardCheck, HelpCircle, Lightbulb, LineChart, UserRound } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const features = [
  { icon: UserRound, title: "Individual attention", text: "Small batches so every student is seen, heard and guided at their own pace." },
  { icon: Lightbulb, title: "Concept-based learning", text: "We teach the 'why' behind every topic, so understanding lasts beyond the exam." },
  { icon: ClipboardCheck, title: "Regular tests", text: "Chapter-wise and monthly tests help students practise and track their growth." },
  { icon: CalendarCheck, title: "Revision sessions", text: "Planned revision before exams so the full syllabus feels familiar and manageable." },
  { icon: HelpCircle, title: "Doubt-clearing support", text: "Dedicated time to ask questions freely and clear doubts one-to-one." },
  { icon: LineChart, title: "Progress monitoring", text: "Parents stay informed about test results, attendance and areas to improve." },
];

export function WhyChoose() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why choose us"
          title="Why parents choose Oasis Academy"
          description="Clear teaching, steady practice and genuine care for every student."
        />
        <div className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="reveal border-t pt-6">
              <f.icon className="h-6 w-6 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-4 text-xl font-medium text-primary">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
