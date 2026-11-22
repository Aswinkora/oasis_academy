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
  { src: hero.url, alt: "Teacher explaining maths on a whiteboard to students", caption: "Maths class in session", category: "Classroom" },
  { src: science.url, alt: "Students doing a science experiment with a teacher", caption: "Hands-on science activity", category: "Activities" },
  { src: study.url, alt: "Two students studying together with textbooks", caption: "Focused study time", category: "Classroom" },
  { src: doubt.url, alt: "Teacher helping a student with a geometry problem", caption: "One-to-one doubt clearing", category: "Activities" },
  { src: event.url, alt: "Students holding certificates at a celebration", caption: "Student achievement day", category: "Events" },
  { src: about.url, alt: "Quiet study room with desks and bookshelves", caption: "Our learning space", category: "Classroom" },
];
