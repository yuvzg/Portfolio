import React, { useRef } from "react";
import { principles } from "../../data/principles";
import { GUTTER } from "../../data/sections";
import { sentenceCase } from "../../lib/text";
import { useMediaQuery, usePrefersReducedMotion, useScrollProgress } from "../../hooks/useMotion";

const STEP = 360 / principles.length; // 90° for four faces

const Face: React.FC<{ p: (typeof principles)[number] }> = ({ p }) => (
  <article className="glass relative h-full rounded-[32px] p-7 sm:p-10 flex flex-col">
    <h3 className="display text-[clamp(2.75rem,6vw,5.5rem)] text-plaster">{sentenceCase(p.title)}</h3>
    <p className="mt-4 text-xl font-medium leading-snug max-w-[34ch]">{p.subtitle}</p>
    <p className="mt-4 text-mist leading-relaxed max-w-[58ch] line-clamp-4 sm:line-clamp-none">{p.description}</p>
    <blockquote className="mt-auto pt-6 border-t border-white/25">
      <p className="italic leading-snug">“{p.quote}”</p>
      <footer className="mt-1 text-[0.9rem] text-mist">{p.author}</footer>
    </blockquote>
  </article>
);

/**
 * "How I work": the four principles sit on the faces of a 3D drum that rolls
 * as you scroll through a tall, pinned section.
 */
export const ApproachSection: React.FC = () => {
  const wrapRef = useRef<HTMLElement>(null);
  const progress = useScrollProgress(wrapRef, "sticky");
  const reduced = usePrefersReducedMotion();
  // The drum needs a tall viewport; landscape phones get the plain grid
  const short = useMediaQuery("(max-height: 600px)");

  if (reduced || short) {
    return (
      <section id="approach" data-nav="dark" aria-labelledby="approach-heading" className={`bg-blueprint-deep text-white ${GUTTER} py-24`}>
        <h2 id="approach-heading" className="display text-[clamp(3.5rem,9vw,8rem)]">How I work</h2>
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {principles.map((p, i) => (
            <Face key={p.number} p={p} />
          ))}
        </div>
      </section>
    );
  }

  // Hold briefly on the first and last face, roll in between
  const eased = Math.min(1, Math.max(0, (progress - 0.06) / 0.88));
  const rotation = eased * STEP * (principles.length - 1);
  const activeIndex = Math.round(rotation / STEP);

  return (
    <section
      id="approach"
      ref={wrapRef}
      data-nav="dark"
      aria-labelledby="approach-heading"
      className="relative bg-blueprint-deep text-white"
      style={{ height: `${principles.length * 90 + 40}svh` }}
    >
      <div className={`sticky top-0 h-svh overflow-hidden ${GUTTER} grid lg:grid-cols-12 gap-x-10 items-center`}>
        <div aria-hidden="true" className="absolute inset-0 blueprint-grid opacity-50 pointer-events-none" />

        {/* Left: heading + progress */}
        <div className="relative lg:col-span-4 pt-24 lg:pt-0 self-start lg:self-center">
          <h2 id="approach-heading" className="display text-[clamp(3.5rem,8vw,7.5rem)]">
            How I work
          </h2>
          <p className="mt-5 text-mist max-w-[34ch] hidden sm:block">
            Four habits I lean on, whether it's a robot in a field or an API under load.
          </p>
          <ol className="mt-8 hidden lg:flex flex-col gap-2" aria-label="Principles">
            {principles.map((p, i) => (
              <li
                key={p.number}
                className={`flex items-center gap-3 transition-colors duration-300 ${
                  i === activeIndex ? "text-white" : "text-white/45"
                }`}
              >
                <span
                  className={`h-[2px] rounded-full bg-current transition-all duration-500 ${
                    i === activeIndex ? "w-10" : "w-4"
                  }`}
                />
                {sentenceCase(p.title)}
              </li>
            ))}
          </ol>
        </div>

        {/* Right: the drum */}
        <div className="relative lg:col-span-8 drum-stage h-[64svh] sm:h-[58svh] max-h-[560px] self-start lg:self-center mt-6 lg:mt-0">
          <div
            className="drum relative w-full h-full"
            style={{ transform: `translateZ(calc(var(--r) * -1)) rotateX(${rotation}deg)`, ["--r" as string]: "min(32svh, 280px)" }}
          >
            {principles.map((p, i) => {
              const angle = i * STEP;
              const distance = Math.abs(angle - rotation);
              const visible = Math.max(0, 1 - distance / (STEP * 1.1));
              return (
                <div
                  key={p.number}
                  className="drum-face absolute inset-0"
                  style={{
                    transform: `rotateX(${-angle}deg) translateZ(var(--r))`,
                    opacity: 0.25 + visible * 0.75,
                  }}
                  aria-hidden={i !== activeIndex}
                >
                  <Face p={p} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
