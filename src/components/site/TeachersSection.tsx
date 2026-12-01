// // import { GraduationCap,Quote,Sparkles, UserRound } from "lucide-react";

// // import { founders,teachers } from "@/config/academy";
// // import { Editable } from "./Editable";
// // import { SectionHeading } from "./SectionHeading";

// // export function TeachersSection() {
// //   return (
// //     <section className="bg-secondary py-20 sm:py-28">
// //       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
// //         <SectionHeading
// //           eyebrow="Our teachers"
// //           title="Meet the people who guide our students"
// //           description="Experienced, caring teachers who make every subject approachable. Teacher profiles will be updated soon."
// //         />
// //         <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
// //           {teachers.map((t, i) => (
// //             <article
// //               key={i}
// //               className="reveal overflow-hidden rounded-xl border bg-card"
// //             >
// //               <div className="relative flex aspect-[4/3] items-center justify-center bg-muted">
// //                 {t.photo ? (
// //                   <img src={t.photo} alt={t.name} className="h-full w-full object-cover" loading="lazy" />
// //                 ) : (
// //                   <div className="flex flex-col items-center gap-2 text-muted-foreground">
// //                     <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/60 bg-card">
// //                       <UserRound className="h-9 w-9 text-primary-soft" aria-hidden="true" />
// //                     </span>
// //                     <span className="text-xs font-medium">Photo coming soon</span>
// //                   </div>
// //                 )}
// //               </div>
// //               <div className="p-6">
// //                 <h3 className="text-lg font-medium text-primary">
// //                   <Editable value={t.name} />
// //                 </h3>
// //                 <p className="mt-1 text-sm font-medium text-primary-soft">
// //                   <Editable value={t.subjects} />
// //                 </p>
// //                 <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
// //                   <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
// //                   <Editable value={t.qualification} />
// //                 </p>
// //                 <p className="mt-1 pl-6 text-sm text-muted-foreground">
// //                   <Editable value={t.experience} />
// //                 </p>
// //               </div>
// //             </article>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }
// import { GraduationCap, Quote, Sparkles, UserRound } from "lucide-react";

// import { teachers, founders } from "@/config/academy";
// import { Editable } from "./Editable";
// import { SectionHeading } from "./SectionHeading";

// export function TeachersSection() {
//   return (
//     <section className="bg-secondary py-20 sm:py-28">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <SectionHeading
//           eyebrow="Our educators"
//           title="Meet the people who guide our students"
//           description="Led by our founders and supported by dedicated subject teachers who make learning clear, approachable, and engaging."
//         />

//         {/* 1. Founders Spotlight */}
//         <div className="mt-14">
//           <div className="mb-6 flex items-center gap-2">
//             <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
//             <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
//               Founders & Mentors
//             </h3>
//           </div>

//           <div className="grid gap-8 md:grid-cols-2">
//             {founders.map((f, i) => (
//               <article
//                 key={i}
//                 className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:border-gold/40 hover:shadow-lift sm:p-8"
//               >
//                 <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
//                   {/* Photo / Avatar */}
//                   <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:w-40">
//                     {f.photo ? (
//                       <img
//                         src={f.photo}
//                         alt={f.name}
//                         className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                         loading="lazy"
//                       />
//                     ) : (
//                       <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
//                         <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-card">
//                           <UserRound className="h-8 w-8 text-primary" aria-hidden="true" />
//                         </span>
//                         {/* <span className="text-xs font-medium">Photo coming soon</span> */}
//                       </div>
//                     )}
//                   </div>

//                   {/* Founder Details */}
//                   <div className="flex flex-1 flex-col">
//                     <span className="inline-flex w-fit items-center rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold-foreground">
//                       {f.role}
//                     </span>

//                     <h4 className="mt-3 text-xl font-semibold text-primary">
//                       <Editable value={f.name} />
//                     </h4>

//                     <p className="mt-1 text-sm font-medium text-primary-soft">
//                       <Editable value={f.subjects} />
//                     </p>

//                     <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
//                       <GraduationCap className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
//                       <Editable value={f.qualification} />
//                       <span aria-hidden="true">•</span>
//                       <Editable value={f.experience} />
//                     </p>

//                     {f.message && (
//                       <div className="mt-4 flex gap-2 rounded-lg bg-secondary/60 p-3 text-xs italic text-muted-foreground">
//                         <Quote className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
//                         <Editable value={f.message} />
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>

//         {/* 2. Other Teaching Faculty Grid */}
//         <div className="mt-16">
//           <h3 className="mb-6 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
//             Subject Faculty
//           </h3>

//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {teachers.map((t, i) => (
//               <article
//                 key={i}
//                 className="overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/20"
//               >
//                 <div className="flex items-center gap-4">
//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
//                     <UserRound className="h-6 w-6" aria-hidden="true" />
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <h4 className="truncate font-semibold text-primary">
//                       <Editable value={t.name} />
//                     </h4>
//                     <p className="truncate text-xs font-medium text-primary-soft">
//                       <Editable value={t.subjects} />
//                     </p>
//                     <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
//                       <GraduationCap className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
//                       <Editable value={t.qualification} />
//                       <Editable value={t.experience} />
//                     </p>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import { Briefcase, GraduationCap, Quote, Sparkles, UserRound } from "lucide-react";

import { teachers, founders } from "@/config/academy";
import { Editable } from "./Editable";
import { SectionHeading } from "./SectionHeading";

export function TeachersSection() {
  return (
    <section className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our educators"
          title="Meet the people who guide our students"
          description="Led by our founders and supported by dedicated subject teachers who make learning clear, approachable, and engaging."
        />

        {/* 1. Founders Spotlight */}
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
              Founders & Mentors
            </h3>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {founders.map((f, i) => (
              <article
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:border-gold/40 hover:shadow-lift sm:p-8"
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  {/* Photo / Avatar */}
                  <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:w-40">
                    {f.photo ? (
                      <img
                        src={f.photo}
                        alt={f.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-card">
                          <UserRound className="h-8 w-8 text-primary" aria-hidden="true" />
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Founder Details */}
                  <div className="flex flex-1 flex-col">
                    <span className="inline-flex w-fit items-center rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold-foreground">
                      {f.role}
                    </span>

                    <h4 className="mt-3 text-xl font-semibold text-primary">
                      <Editable value={f.name} />
                    </h4>

                    <p className="mt-1 text-sm font-medium text-primary-soft">
                      <Editable value={f.subjects} />
                    </p>

                    <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                      <GraduationCap className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      <Editable value={f.qualification} />
                      <span aria-hidden="true">•</span>
                      <span className="flex items-center gap-1 font-medium text-primary-soft">
                        <Briefcase className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <Editable value={f.experience} />
                      </span>
                    </p>

                    {f.message && (
                      <div className="mt-4 flex gap-2 rounded-lg bg-secondary/60 p-3 text-xs italic text-muted-foreground">
                        <Quote className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                        <Editable value={f.message} />
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 2. Subject Faculty Grid */}
        <div className="mt-16">
          <h3 className="mb-6 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Subject Faculty
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teachers.map((t, i) => (
              <article
                key={i}
                className="overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/20"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <UserRound className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate font-semibold text-primary">
                      <Editable value={t.name} />
                    </h4>
                    <p className="truncate text-xs font-medium text-primary-soft">
                      <Editable value={t.subjects} />
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                        <Editable value={t.qualification} />
                      </span>
                      {t.experience && (
                        <>
                          <span aria-hidden="true" className="text-muted-foreground/40">•</span>
                          <span className="flex items-center gap-1 font-medium text-primary-soft">
                            <Briefcase className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
                            <Editable value={t.experience} />
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
