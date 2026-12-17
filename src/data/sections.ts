export interface SectionLink {
  id: string;
  label: string;
}

/** Sections shown in the top navigation. */
export const NAV_SECTIONS: SectionLink[] = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/** Which nav item each page section belongs to (sections without one highlight nothing). */
export const NAV_FOR_SECTION: Record<string, string | undefined> = {
  top: undefined,
  work: "work",
  experience: "experience",
  about: "about",
  approach: "about",
  tools: "about",
  contact: "contact",
};

/** Shared page gutters so every section aligns to the same left edge. */
export const GUTTER = "px-6 sm:px-10 lg:px-16";
