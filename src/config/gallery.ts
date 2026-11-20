import hero from "@/assets/oasis-hero.jpg.asset.json";
import heroTeacher from "@/assets/oasis-hero-teacher.jpg.asset.json";
import about from "@/assets/oasis-about.jpg.asset.json";
import science from "@/assets/oasis-gallery-science.jpg.asset.json";
import study from "@/assets/oasis-gallery-study.jpg.asset.json";
import doubt from "@/assets/oasis-gallery-doubt.jpg.asset.json";
import event from "@/assets/oasis-gallery-event.jpg.asset.json";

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
  { src: hero.url, alt: "Teacher explaining maths on a whiteboard to students", caption: "Maths class in session", category: "Classroom" },
  { src: science.url, alt: "Students doing a science experiment with a teacher", caption: "Hands-on science activity", category: "Activities" },
  { src: study.url, alt: "Two students studying together with textbooks", caption: "Focused study time", category: "Classroom" },
  { src: doubt.url, alt: "Teacher helping a student with a geometry problem", caption: "One-to-one doubt clearing", category: "Activities" },
  { src: event.url, alt: "Students holding certificates at a celebration", caption: "Student achievement day", category: "Events" },
  { src: about.url, alt: "Quiet study room with desks and bookshelves", caption: "Our learning space", category: "Classroom" },
];
