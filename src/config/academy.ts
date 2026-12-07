/**
 * OASIS ACADEMY — all editable website details live in this one file.
 *
 * Anything wrapped in [square brackets] is a placeholder that still needs real
 * information. Placeholders are shown on the site with a dashed gold underline
 * so they are easy to spot. Replace the text inside the quotes to update the site.
 */

export const academy = {
  name: "OASIS ACADEMY",
  shortName: "Oasis Academy",
  tagline: "We Let Your. Mind Thrive.",
  intro:
    "A focused tuition centre for students of Classes 5 to 10, where clear concepts, steady practice and personal care help every learner grow in confidence.",

  // contact: {
  //   address: "Near Nagalassery Highschool & Opposite Petrol Pump, Vavanoor, Palakkad, Kerala 679533",
  //   phone: "+91 90486 21118",
  //   /** Digits only with country code, e.g. "919876543210". Leave empty until available. */
  //   whatsappNumber: "919048621118",
  //   whatsappDisplay: "+91 90486 21118",
  //   email: "[Email address]",
  //   openingHours: [
  //     { days: "[Monday – Friday]", time: "[Opening time – Closing time]" },
  //     { days: "[Saturday]", time: "[Opening time – Closing time]" },
  //     { days: "[Sunday]", time: "[Open / Closed]" },
  //   ],
  //   /** Place name or full address used for the Google Map. Leave empty to show a placeholder. */
  //   mapQuery: "",
  // },
  contact: {
  address: "Near Nagalassery Highschool & Opposite Petrol Pump, Vavanoor, Palakkad, Kerala 679533",
  phone: "+91 90486 21118",
  whatsappNumber: "91 9048621118",
  whatsappDisplay: "+91 9048621118",
  email: "oasisacademyvavanoor@gmail.com",
  openingHours: [
    { days: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { days: "Saturday", time: "9:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  /** Landmark used for the interactive Google Map pin */
  mapQuery: "10.766376, 76.143761",
},


  whatsappMessage: "Hello Oasis Academy, I would like to know more about admissions.",

  social: [
    { label: "Facebook", href: "" },
    { label: "Instagram", href: "https://www.instagram.com/oasis_academy2024?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==" },
    { label: "YouTube", href: "" },
  ],
} as const;

export type ClassInfo = {
  grade: number;
  title: string;
  stage: string;
  description: string;
  subjects: string[];
  highlights: string[];
};

/** Edit subjects and descriptions for each class here. */
export const classes: ClassInfo[] = [
  {
    grade: 5,
    title: "Class 5",
    stage: "Foundation",
    description:
      "Building strong basics in reading, numbers and curiosity, with gentle guidance and lots of encouragement.",
    subjects: ["Mathematics", "English", "Science", "Social Studies"],
    highlights: ["Strong number sense", "Reading & writing practice", "Activity-based learning"],
  },
  {
    grade: 6,
    title: "Class 6",
    stage: "Foundation",
    description:
      "A smooth step into middle school with clear explanations of new topics and good study habits.",
    subjects: ["Mathematics", "English", "Science", "Social Studies"],
    highlights: ["Concept clarity", "Note-making skills", "Weekly practice"],
  },
  {
    grade: 7,
    title: "Class 7",
    stage: "Middle School",
    description:
      "Deeper understanding of maths and science through examples, practice sheets and regular review.",
    subjects: ["Mathematics", "English", "Science", "Social Studies"],
    highlights: ["Problem-solving practice", "Chapter-wise tests", "Doubt sessions"],
  },
  {
    grade: 8,
    title: "Class 8",
    stage: "Middle School",
    description:
      "Preparing for higher classes with stronger fundamentals in algebra, geometry and science concepts.",
    subjects: ["Mathematics", "English", "Science", "Social Studies"],
    highlights: ["Algebra & geometry focus", "Science concepts", "Revision schedules"],
  },
  {
    grade: 9,
    title: "Class 9",
    stage: "Secondary",
    description:
      "Laying the groundwork for board exams with a structured syllabus plan and consistent testing.",
    subjects: ["Mathematics", "Science", "English", "Social Science"],
    highlights: ["Board-ready foundations", "Regular unit tests", "Progress reviews"],
  },
  {
    grade: 10,
    title: "Class 10",
    stage: "Board Year",
    description:
      "Focused board exam preparation with full-syllabus revision, practice papers and exam strategy.",
    subjects: ["Mathematics", "Science", "English", "Social Science"],
    highlights: ["Previous-year papers", "Mock exams", "Exam-time strategy"],
  },
];

/** Teacher profiles — placeholders until real details and photos are provided. */
export type Teacher = {
  name: string;
  subjects: string;
  qualification: string;
  experience: string;
  /** Imported photo URL. Leave undefined to show the initials placeholder. */
  photo?: string;
};

export const founders = [
  {
    name: "Aswathi M",
    role: "Founder of Oasis Academy",
    subjects: "English Faculty",
    qualification: "M.A., M.Ed., KTET 2 & 3",
    experience: "9 Years Experience",
    message: "Nurturing young minds, inspiring confidence, and shaping bright futures through dedicated guidance.",
    photo: undefined,
  },
  {
    name: "Anju M P",
    role: "Founder of Oasis Academy",
    subjects: "Biology Faculty",
    qualification: "M.Sc., B.Ed., SET, KTET",
    experience: "7 Years Experience",
    message: "Together, we learn, inspire, and grow — one team, one vision, endless possibilities.",
    photo: undefined,
  },
];

export const teachers: Teacher[] = [
  {
    name: "Anupama",
    subjects: "Physics",
    qualification: "M.Sc.",
    experience: "2 Years Experience",
  },
  {
    name: "Rekha C P",
    subjects: "Chemistry",
    qualification: "B.Sc., B.Ed.",
    experience: "7 Years Experience",
  },
  {
    name: "Deepthi V K",
    subjects: "Chemistry",
    qualification: "B.Sc., B.Ed., KTET",
    experience: "6 Years Experience",
  },
  {
    name: "Sathi K P",
    subjects: "Mathematics",
    qualification: "B.Sc., B.Ed., KTET",
    experience: "7 Years Experience",
  },
  {
    name: "Anagha P P",
    subjects: "Mathematics (UP)",
    qualification: "D.El.Ed., KTET",
    experience: "6 Months Experience",
  },
  {
    name: "Maya Raj",
    subjects: "Hindi",
    qualification: "B.Ed., KTET",
    experience: "8 Years Experience",
  },
  {
    name: "Rashida V S",
    subjects: "Geography",
    qualification: "M.A., B.Ed.",
    experience: "1 Year Experience",
  },
  {
    name: "Shamsiya Farhana M",
    subjects: "Geography",
    qualification: "Human Resource Management",
    experience: "3 Years Experience",
  },
  {
    name: "Uthara V D",
    subjects: "History",
    qualification: "B.A., M.A.",
    experience: "1 Year Experience",
  },
];

/**
 * Testimonials — these are placeholders, not real reviews.
 * Replace with genuine feedback (with permission) and set `isPlaceholder: false`.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  isPlaceholder: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote: "[Add a genuine quote from a parent about their child's experience at Oasis Academy.]",
    name: "[Parent name]",
    role: "[Parent of a Class 8 student]",
    isPlaceholder: true,
  },
  {
    quote: "[Add a genuine quote from a student about how the classes helped them.]",
    name: "[Student name]",
    role: "[Class 10 student]",
    isPlaceholder: true,
  },
  {
    quote: "[Add another genuine quote from a parent or student.]",
    name: "[Name]",
    role: "[Parent / Student, Class]",
    isPlaceholder: true,
  },
];

/** Returns true for values still written as [placeholder]. */
export function isPlaceholder(value: string | undefined | null): boolean {
  if (!value) return true;
  return /^\[.*\]$/.test(value.trim());
}

export function whatsappLink(message: string = academy.whatsappMessage): string {
  const text = encodeURIComponent(message);
  const number = academy.contact.whatsappNumber.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}

export type Faq = { question: string; answer: string };

/** Parent FAQs shown on the home page. Edit answers to match how the academy works. */
export const faqs: Faq[] = [
  { question: "Which classes do you teach?", answer: "We offer tuition for students of Classes 5 to 10." },
  { question: "How many students are in a batch?", answer: "[Batch size, e.g. up to 15 students]" },
  { question: "Do you help students with doubts?", answer: "[How doubt-clearing works, e.g. after class or on request]" },
  { question: "Are there regular tests and updates for parents?", answer: "[How often tests are held and how parents are updated]" },
  { question: "Can my child attend a demo class first?", answer: "[Yes / No, and how to book a demo class]" },
];

/** tel: link for the phone number, or undefined while it is still a placeholder. */
export function phoneLink(): string | undefined {
  return isPlaceholder(academy.contact.phone) ? undefined : `tel:${academy.contact.phone.replace(/[^0-9+]/g, "")}`;
}
