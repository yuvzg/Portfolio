/** "QUESTION EVERYTHING" -> "Question everything". Keeps known acronyms intact. */
const ACRONYMS = ["ai", "ros2", "ieee", "ugv", "api", "ui"];

export const sentenceCase = (s: string) =>
  s
    .toLowerCase()
    .split(" ")
    .map((w, i) => {
      if (ACRONYMS.includes(w.replace(/[^a-z0-9]/g, ""))) return w.toUpperCase();
      return i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w;
    })
    .join(" ");
