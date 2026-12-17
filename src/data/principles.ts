export interface EngineeringPrinciple {
  number: string;
  title: string;
  subtitle: string;
  quote: string;
  author: string;
  description: string;
}

export const principles: EngineeringPrinciple[] = [
  {
    number: "",
    title: "QUESTION EVERYTHING",
    subtitle: "Understand the problem before attempting to solve it.",
    quote: "The only true wisdom is in knowing you know nothing.",
    author: "Attributed to Socrates",
    description: "Every architectural flaw stems from an untested assumption. Before writing a line of code or designing a schematic, deconstruct the problem to its foundational axioms. Question specifications, question legacy constraints, and discern between real physical requirements and habit.",
  },
  {
    number: "02",
    title: "THINK IN SYSTEMS",
    subtitle: "Design solutions by considering the entire architecture.",
    quote: "The whole is something over and above its parts.",
    author: "Aristotle, Metaphysics (paraphrased)",
    description: "Software never executes in a vacuum. It interacts with operating systems, network latency, database limits, mechanical actuators, and human cognition. Good engineering isolates failure domains and optimizes for global system stability rather than isolated component elegance.",
  },
  {
    number: "03",
    title: "BUILD & EXPERIMENT",
    subtitle: "Turn ideas into working systems through experimentation and iteration.",
    quote: "For the things we have to learn before we can do them, we learn by doing them.",
    author: "Aristotle, Nicomachean Ethics",
    description: "Analysis paralysis kills innovation. The quickest way to validate a distributed architecture or a robotics perception algorithm is to build a high-fidelity prototype, subject it to stress, and let empirical results expose the weak links.",
  },
  {
    number: "04",
    title: "REFINE RELENTLESSLY",
    subtitle: "Test, measure, optimize and improve.",
    quote: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    author: "Will Durant (on Aristotle)",
    description: "Craftsmanship lies in the iterative pass: shaving milliseconds off a point-cloud filter, sanitizing edge cases, tightening types, and polishing micro-interactions. Engineering excellence is the cumulative delta of hundreds of small, deliberate refinements.",
  }
];

