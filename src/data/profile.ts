export interface Profile {
  name: string;
  firstName: string;
  tagline: string;
  location: string;
  email: string;
  resumeUrl: string;
  availability: string;
  /** Formspree (or similar) endpoint, e.g. "https://formspree.io/f/abcdwxyz". Empty = fall back to mailto. */
  formEndpoint: string;
  socials: {
    platform: "GitHub" | "LinkedIn" | "LeetCode" | "Instagram" | "Email";
    url: string;
    label: string;
  }[];
  about: {
    whoIAm: string;
    journey: string;
    whatDrivesMe: string;
  };
}

export const profile: Profile = {
  name: "Yuvraj Gupta",
  firstName: "Yuvraj",
  tagline: "I build software for robots, backends and the web.",
  location: "New Delhi, India",
  email: "yuvrajg151@gmail.com",
  resumeUrl: "https://drive.google.com/file/d/1xTRWPx7gP4li4_AvPpNgkVVj-LZdbYiF/view?usp=sharing",
  availability: "I'm looking for software engineering internships, and I'm always happy to talk about robotics or backend work.",
  formEndpoint: "",
  socials: [
    { platform: "GitHub", url: "https://github.com/yuvzg", label: "github.com/yuvzg" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/yuvrajguptaa/", label: "linkedin.com/in/yuvrajguptaa" },
    { platform: "LeetCode", url: "https://leetcode.com/u/RookieG/", label: "leetcode.com/u/RookieG" },
    { platform: "Instagram", url: "https://www.instagram.com/_yuvraj808_/", label: "instagram.com/_yuvraj808_" },
    { platform: "Email", url: "mailto:yuvrajg151@gmail.com", label: "yuvrajg151@gmail.com" }
  ],
  about: {
    whoIAm: "I'm an engineering undergraduate at Delhi Technological University who builds software for robots, backends and the web. Most of my work sits where code meets the physical world: perception pipelines, navigation stacks, and the services around them.",
    journey: "I started with competitive programming and full-stack side projects, then joined UGV-DTU, where I went on to become Vice-Captain. Taking our autonomous vehicle to IGVC in Michigan and to ICMTC taught me to write software that keeps working when the sensors are noisy, the grass is wet and the clock is running.",
    whatDrivesMe: "I like problems with hard constraints: cutting a perception loop from 110ms to 34ms, or making a backend degrade gracefully instead of falling over. I try to understand a problem properly before building, and to measure whether the fix actually worked.",
  }
};
