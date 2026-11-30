const hero = { url: "/images/oasis-hero.jpg" };
const heroTeacher = { url: "/images/oasis-hero-teacher.jpg" };
const about = { url: "/images/oasis-about.jpg" };
const science = { url: "/images/oasis-gallery-science.jpg" };
const study = { url: "/images/oasis-gallery-study.jpg" };
const doubt = { url: "/images/oasis-gallery-doubt.jpg" };
const event = { url: "/images/oasis-gallery-event.jpg" };

export const images = {
  hero: heroTeacher.url,
  about: about.url,
};

export type GalleryCategory = "Classroom" | "Activities" | "Events";

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
};

/**
 * Sample images for the gallery. Replace these with the academy's own photos
 * of classrooms, teaching activities and events.
 */
export const gallery: GalleryItem[] = [
  {
    src: "/images/gallary/weekendexam.png",
    alt: "Students writing the SSLC weekend exam in the study hall at Oasis Academy",
    caption: "SSLC Weekend Intensive Exam",
    category: "Classroom",
  },
  {
    src: "/images/gallary/parentsmeeting.png",
    alt: "Teachers and parents interaction at Oasis Academy during the 8th and 9th grade parents meet",
    caption: "Classes 8 & 9 Parents Meet",
    category: "Activities",
  },
  {
    src: "/images/gallary/trip.png",
    alt: "Oasis Academy students and faculty group photo during the Vagamon study tour",
    caption: "Vagamon Study Tour",
    category: "Events",
  },
  {
    src: "/images/gallary/result.png",
    alt: "SSLC 100% result toppers congratulations announcement of Oasis Academy",
    caption: "SSLC Toppers & 100% Victory",
    category: "Events",
  },
  {
    src: "/images/gallary/farewell.png",
    alt: "Oasis Academy students and teachers gathering",
    caption: "Oasis Academy Family",
    category: "Events",
  },
  {
    src: "/images/gallary/students.png",
    alt: "Students enjoying during the study tour",
    caption: "Study Tour Moments",
    category: "Activities",
  },
  {
    src: "/images/gallary/vagamon.png",
    alt: "Vavanoor to Vagamon Oasis Academy study trip announcement",
    caption: "Vavanoor to Vagamon Trip",
    category: "Activities",
  },
];
