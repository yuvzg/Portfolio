import React from "react";
import { profile } from "../../data/profile";
import { GUTTER } from "../../data/sections";

export const Footer: React.FC = () => (
  <footer className={`bg-blueprint-deep text-mist ${GUTTER} py-8 text-[0.95rem]`}>
    <div className="flex flex-col sm:flex-row gap-2 sm:items-baseline sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name}. Built with React and Tailwind.
      </p>
      <a href="#top" className="link text-white">
        Back to top
      </a>
    </div>
  </footer>
);
