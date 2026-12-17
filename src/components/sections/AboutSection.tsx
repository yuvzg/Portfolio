import React from "react";
import { profile } from "../../data/profile";
import { GUTTER } from "../../data/sections";
import { InstagramIcon } from "../ui/BrandIcons";

const INSTAGRAM = {
  handle: "_yuvraj808_",
  postUrl: "https://www.instagram.com/p/DUtgrxBE6gl/",
  profileUrl: "https://www.instagram.com/_yuvraj808_/",
  image: "/images/instagram-dubai.jpg",
  caption: "This was a story I never wanted to end! 🥂",
  date: "February 2026",
};

/** A photo card with liquid-glass chips floating over it. */
const InstagramCard: React.FC = () => (
  <figure className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
    <a
      href={INSTAGRAM.postUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block relative overflow-hidden rounded-[28px] aspect-[4/5] rotate-[1.5deg] hover:rotate-0 transition-transform duration-500 shadow-[0_40px_80px_-30px_rgb(18_23_43/0.6)]"
      aria-label={`Watch @${INSTAGRAM.handle}'s reel on Instagram`}
    >
      <img
        src={INSTAGRAM.image}
        alt="A city at night seen from high above, roads lit in gold"
        loading="lazy"
        className="w-full h-full object-cover scale-[1.18] group-hover:scale-[1.22] transition-transform duration-700"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/30" />

      {/* Handle chip */}
      <span className="glass absolute top-4 left-4 flex items-center gap-2.5 rounded-full p-1.5 pr-4">
        <span className="grid place-items-center w-8 h-8 rounded-full bg-[conic-gradient(from_210deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)]">
          <span className="grid place-items-center w-[26px] h-[26px] rounded-full bg-blueprint text-[0.62rem] font-bold">
            YG
          </span>
        </span>
        <span className="text-[0.9rem] font-semibold">@{INSTAGRAM.handle}</span>
      </span>

      {/* Caption card */}
      <figcaption className="glass absolute left-4 right-4 bottom-4 rounded-2xl p-4">
        <p className="font-medium leading-snug">{INSTAGRAM.caption}</p>
        <p className="mt-2 flex items-center justify-between text-[0.85rem]">
          <span className="text-white/75">{INSTAGRAM.date}</span>
          <span className="font-semibold">Watch the reel</span>
        </p>
      </figcaption>
    </a>

    {/* Chip overlapping the card edge, like a sticker */}
    <a
      href={INSTAGRAM.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute -top-4 -right-3 sm:-right-6 flex items-center gap-2 rounded-full bg-signal text-ink px-4 py-2 text-[0.9rem] font-semibold shadow-[0_12px_24px_-10px_rgb(18_23_43/0.5)] -rotate-3 hover:rotate-0 transition-transform"
    >
      <InstagramIcon className="w-4 h-4" />
      Follow on Instagram
    </a>
  </figure>
);

export const AboutSection: React.FC = () => {
  const { whoIAm, journey, whatDrivesMe } = profile.about;

  return (
    <section
      id="about"
      data-nav="light"
      aria-labelledby="about-heading"
      className={`relative isolate overflow-hidden bg-plaster text-ink ${GUTTER} py-24 lg:py-32`}
    >
      {/* Seated philosopher, bleeding off the left edge on wide screens */}
      <img
        src="/images/philosopher-seated.webp"
        alt=""
        aria-hidden="true"
        width={1350}
        height={1165}
        loading="lazy"
        className="hidden xl:block absolute -z-10 bottom-0 left-[-19vw] 2xl:left-[-12vw] h-[min(60vh,540px)] w-auto max-w-none object-contain opacity-95 drop-shadow-[0_24px_30px_rgba(18,23,43,0.22)]"
      />

      <div className="grid lg:grid-cols-12 gap-x-10 gap-y-14 items-start">
        <div className="lg:col-span-7 xl:col-span-5 xl:col-start-4">
          <h2 id="about-heading" className="display text-[clamp(3.5rem,9vw,8rem)]">
            About
          </h2>
          <div className="mt-8 flex flex-col gap-5 text-lg leading-[1.65] max-w-[60ch]">
            <p>{whoIAm}</p>
            <p>{journey}</p>
            <p>{whatDrivesMe}</p>
          </div>

          {/* Quick facts */}
          <dl className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              ["Studying", "Electrical Engineering at DTU"],
              ["Based in", profile.location],
              ["Practice", "300+ DSA problems solved"],
            ].map(([k, v]) => (
              <div key={k} className="glass-light relative rounded-2xl p-4">
                <dt className="text-[0.85rem] text-slate">{k}</dt>
                <dd className="mt-1 font-semibold leading-snug">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8">
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="link font-semibold">
              Read my resume
            </a>
          </p>
        </div>

        <div className="lg:col-span-5 xl:col-span-3 xl:col-start-10 lg:pt-24">
          <InstagramCard />
        </div>
      </div>

      {/* Below xl the statue can't sit beside the text, so it closes the section instead */}
      <img
        src="/images/philosopher-seated.webp"
        alt=""
        aria-hidden="true"
        width={1350}
        height={1165}
        loading="lazy"
        className="xl:hidden block mt-14 -mb-24 lg:-mb-32 -ml-6 sm:-ml-10 lg:-ml-16 w-[92vw] sm:w-[70vw] max-w-[620px] h-auto drop-shadow-[0_24px_30px_rgba(18,23,43,0.22)]"
      />
    </section>
  );
};
