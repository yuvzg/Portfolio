import React from "react";
import { ContactForm } from "../ui/ContactForm";
import { SocialIcon } from "../ui/BrandIcons";
import { profile } from "../../data/profile";
import { GUTTER } from "../../data/sections";

export const ContactSection: React.FC = () => {
  const links = profile.socials.filter((s) => s.platform !== "Email");

  return (
    <section
      id="contact"
      data-nav="dark"
      aria-labelledby="contact-heading"
      className={`bg-blueprint text-white ${GUTTER} py-24 lg:py-32`}
    >
      <div className="grid lg:grid-cols-12 gap-x-10 gap-y-14">
        <div className="lg:col-span-6">
          <h2 id="contact-heading" className="display text-[clamp(3.5rem,9vw,8rem)]">
            Get in touch
          </h2>
          <p className="mt-6 text-lg text-mist max-w-[44ch]">{profile.availability}</p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block text-[clamp(1.4rem,3vw,2.25rem)] font-semibold tracking-tight link break-all"
          >
            {profile.email}
          </a>

          <ul className="mt-8 flex flex-col gap-2">
            {links.map((s) => (
              <li key={s.platform}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-mist hover:text-white transition-colors"
                >
                  <SocialIcon platform={s.platform} className="w-4 h-4" />
                  <span>
                    {s.platform} <span className="text-white/60">/ {s.label.split("/").pop()}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};
