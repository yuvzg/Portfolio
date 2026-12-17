import React, { useRef } from "react";
import {
  siCplusplus,
  siPython,
  siTypescript,
  siJavascript,
  siGnubash,
  siNodedotjs,
  siExpress,
  siFastify,
  siPrisma,
  siPostgresql,
  siMongodb,
  siRedis,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siFlutter,
  siRos,
  siOpencv,
  siDocker,
  siGit,
  siGithubactions,
  siLinux,
  siNvidia,
  siVite,
  type SimpleIcon,
} from "simple-icons";
import { capabilities } from "../../data/capabilities";
import { GUTTER } from "../../data/sections";
import { sentenceCase } from "../../lib/text";
import { usePrefersReducedMotion, useScrollProgress } from "../../hooks/useMotion";

type Tool = { name: string; icon?: SimpleIcon };

const ROWS: Tool[][] = [
  [
    { name: "C++", icon: siCplusplus },
    { name: "Python", icon: siPython },
    { name: "TypeScript", icon: siTypescript },
    { name: "JavaScript", icon: siJavascript },
    { name: "SQL" },
    { name: "Bash", icon: siGnubash },
    { name: "ROS 2", icon: siRos },
    { name: "OpenCV", icon: siOpencv },
    { name: "NVIDIA Jetson", icon: siNvidia },
  ],
  [
    { name: "Node.js", icon: siNodedotjs },
    { name: "Express", icon: siExpress },
    { name: "Fastify", icon: siFastify },
    { name: "Prisma", icon: siPrisma },
    { name: "PostgreSQL", icon: siPostgresql },
    { name: "MongoDB", icon: siMongodb },
    { name: "Redis", icon: siRedis },
    { name: "BullMQ" },
    { name: "REST APIs" },
  ],
  [
    { name: "React", icon: siReact },
    { name: "Next.js", icon: siNextdotjs },
    { name: "Tailwind CSS", icon: siTailwindcss },
    { name: "Flutter", icon: siFlutter },
    { name: "Docker", icon: siDocker },
    { name: "Git", icon: siGit },
    { name: "GitHub Actions", icon: siGithubactions },
    { name: "Linux", icon: siLinux },
    { name: "Vite", icon: siVite },
  ],
];

const Pill: React.FC<{ tool: Tool; copy?: boolean }> = ({ tool, copy }) => (
  <li aria-hidden={copy || undefined} className="glass-light relative flex items-center gap-3 rounded-full pl-2 pr-5 py-2 shrink-0">
    <span className="grid place-items-center w-10 h-10 rounded-full bg-white shadow-[inset_0_0_0_1px_rgb(18_23_43/0.06)]">
      {tool.icon ? (
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true" fill={`#${tool.icon.hex}`}>
          <path d={tool.icon.path} />
        </svg>
      ) : (
        <span className="text-[0.7rem] font-bold text-slate">{tool.name.slice(0, 2)}</span>
      )}
    </span>
    <span className="text-lg font-semibold tracking-tight whitespace-nowrap">{tool.name}</span>
  </li>
);

export const ArsenalSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const progress = useScrollProgress(ref, "through");
  const reduced = usePrefersReducedMotion();
  const shift = reduced ? 0 : (progress - 0.5) * 520;

  return (
    <section
      id="tools"
      ref={ref}
      data-nav="light"
      aria-labelledby="tools-heading"
      className="relative z-10 -mt-12 rounded-t-[2.5rem] bg-plaster text-ink py-20 lg:py-28 overflow-hidden shadow-[0_-30px_60px_-30px_rgb(6_14_50/0.5)]"
    >
      <div className={`${GUTTER} grid lg:grid-cols-12 gap-x-10 items-end`}>
        <h2 id="tools-heading" className="display text-[clamp(3.5rem,9vw,8rem)] lg:col-span-7">
          Tools I use
        </h2>
        <p className="mt-6 lg:mt-0 lg:col-span-4 lg:col-start-9 text-slate max-w-[42ch]">
          Languages and frameworks from my internship, the robot and my own projects.
        </p>
      </div>

      {/* Rolling rows, driven by scroll */}
      <div className="mt-14 flex flex-col gap-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        {ROWS.map((row, i) => {
          const dir = i % 2 ? 1 : -1;
          return (
            <ul
              key={i}
              aria-label={i === 0 ? "Languages and robotics" : i === 1 ? "Backend and data" : "Frontend and tooling"}
              className="flex gap-4 w-max will-change-transform"
              style={{ transform: `translateX(${dir * shift - 260 - i * 90}px)` }}
            >
              {[...row, ...row].map((tool, j) => (
                <Pill key={`${tool.name}-${j}`} tool={tool} copy={j >= row.length} />
              ))}
            </ul>
          );
        })}
      </div>

      {/* Grouped list for scanning */}
      <dl className={`${GUTTER} mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8`}>
        {capabilities.map((cat) => (
          <div key={cat.id} className="border-t-2 border-ink pt-4">
            <dt className="font-semibold">{sentenceCase(cat.title)}</dt>
            <dd className="mt-1 text-slate leading-relaxed">{cat.skills.map((s) => s.name).join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
