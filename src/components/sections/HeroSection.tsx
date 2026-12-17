import React, { useRef } from "react";
import { profile } from "../../data/profile";
import { GUTTER } from "../../data/sections";
import { usePointerParallax, usePrefersReducedMotion } from "../../hooks/useMotion";

interface Credential {
  logo: string;
  title: string;
  detail: string;
  href?: string;
  /** Desktop position around the statue (percent of the statue box) and parallax depth. */
  pos: string;
  depth: number;
  delay: string;
}

const CREDENTIALS: Credential[] = [
  {
    logo: "/images/logo-ieee.png",
    title: "Paper at IEEE ICCE 2026",
    detail: "Sensor fusion for AGNI",
    href: "https://ieeexplore.ieee.org/document/11449757",
    pos: "lg:left-[2%] lg:top-[10%]",
    depth: 18,
    delay: "[animation-delay:520ms]",
  },
  {
    logo: "/images/logo-icmtc.png",
    title: "4th overall, 1st in presentation",
    detail: "ICMTC-8 UGVC, Cairo 2024",
    pos: "lg:right-[4%] lg:top-[24%]",
    depth: -14,
    delay: "[animation-delay:620ms]",
  },
  {
    logo: "/images/logo-igvc.png",
    title: "Global top 15",
    detail: "IGVC 2025, Michigan",
    pos: "lg:left-[-6%] lg:top-[52%]",
    depth: 24,
    delay: "[animation-delay:720ms]",
  },
  {
    logo: "/images/logo-isdc.png",
    title: "Top 10 global rank",
    detail: "ISDC 2026, Udupi",
    pos: "lg:right-[10%] lg:top-[64%]",
    depth: -20,
    delay: "[animation-delay:820ms]",
  },
];

const Chip: React.FC<{ c: Credential; floating?: boolean }> = ({ c, floating }) => {
  const body = (
    <>
      <img src={c.logo} alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover bg-white shrink-0" />
      <span className="flex flex-col leading-tight pr-2">
        <span className="font-semibold text-[0.95rem]">{c.title}</span>
        <span className="text-[0.82rem] text-white/75">{c.detail}</span>
      </span>
    </>
  );
  const cls = `glass relative flex items-center gap-3 rounded-full p-1.5 whitespace-nowrap ${
    floating ? `lg:absolute ${c.pos} animate-rise ${c.delay}` : ""
  }`;
  const style = floating
    ? ({ translate: `calc(var(--mx, 0) * ${c.depth}px) calc(var(--my, 0) * ${c.depth * 0.6}px)` } as React.CSSProperties)
    : undefined;
  return c.href ? (
    <a href={c.href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:bg-white/25 transition-colors`} style={style}>
      {body}
    </a>
  ) : (
    <div className={cls} style={style}>
      {body}
    </div>
  );
};

export const HeroSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  usePointerParallax(ref, !reduced);

  return (
    <section
      id="top"
      ref={ref}
      data-nav="dark"
      className="relative isolate overflow-hidden bg-blueprint text-white"
    >
      {/* Blueprint grid + soft light behind the statue */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 blueprint-grid" />
      <div
        aria-hidden="true"
        className="absolute -z-10 right-[-10%] top-[10%] w-[70vw] h-[70vw] rounded-full bg-[radial-gradient(circle,rgb(120_150_255/0.35),transparent_62%)]"
      />

      <div className={`relative ${GUTTER} pt-28 sm:pt-32 pb-12 lg:pb-14 lg:min-h-svh flex flex-col`}>
        {/* The name, set like an exhibition poster */}
        <h1 className="display relative z-0 mt-4 text-plaster text-[clamp(5.25rem,24vw,21rem)] lg:text-[min(17vw,25svh)] -ml-[0.04em]">
          <span className="block animate-rise [animation-delay:60ms]">{profile.firstName}</span>
          <span className="block animate-rise [animation-delay:140ms]">Gupta</span>
        </h1>

        {/* Statue with floating credential chips */}
        <div
          className="relative z-10 -mt-[7vw] self-end -mr-6 sm:-mr-4 lg:m-0 lg:absolute lg:bottom-0 lg:right-[-3vw] xl:right-[1vw] lg:w-[min(56vw,1040px)] lg:h-[86svh]"
        >
          <img
            src="/images/philosopher-laptop.webp"
            alt=""
            aria-hidden="true"
            width={1500}
            height={1049}
            fetchPriority="high"
            className="pointer-events-none w-[88vw] sm:w-[68vw] max-w-[640px] h-auto lg:w-auto lg:max-w-none lg:absolute lg:bottom-0 lg:right-0 lg:h-[72svh] lg:max-h-[720px] object-contain drop-shadow-[0_30px_40px_rgba(10,20,60,0.45)] animate-rise [animation-delay:260ms] [animation-duration:1.2s]"
            style={{ translate: "calc(var(--mx, 0) * -8px) calc(var(--my, 0) * -5px)" }}
          />
          <div className="hidden lg:block">
            {CREDENTIALS.map((c) => (
              <Chip key={c.title} c={c} floating />
            ))}
          </div>
        </div>

        {/* Intro */}
        <div className="relative z-20 mt-6 lg:mt-auto lg:pt-10 max-w-xl animate-rise [animation-delay:380ms]">
          <p className="text-[1.7rem] sm:text-[2.1rem] leading-[1.15] font-medium tracking-tight text-balance">
            {profile.tagline}
          </p>
          <p className="mt-4 text-mist max-w-[46ch]">
            I study electrical engineering at Delhi Technological University and I'm Vice-Captain of
            UGV-DTU, our autonomous ground vehicle team.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center px-6 py-3 rounded-full bg-plaster text-ink font-semibold hover:bg-white transition-colors shadow-[0_10px_30px_-10px_rgb(6_14_50/0.6)]"
            >
              See my work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="glass relative inline-flex items-center px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition-colors"
            >
              Email me
            </a>
          </div>
        </div>

        {/* Credentials as a simple grid on small screens */}
        <div className="lg:hidden relative z-20 mt-10 grid sm:grid-cols-2 gap-3">
          {CREDENTIALS.map((c) => (
            <Chip key={c.title} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
};
