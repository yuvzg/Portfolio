import React, { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { GUTTER } from "../data/sections";
import { NotFoundPage } from "./NotFoundPage";
import { TopNav } from "../components/navigation/TopNav";

/** A case-study section: heading in a left column, content in a readable right column. */
const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="grid lg:grid-cols-12 gap-x-10 gap-y-4 border-t-2 border-ink pt-8 pb-14">
    <h2 className="lg:col-span-3 text-xl font-semibold tracking-tight">{title}</h2>
    <div className="lg:col-span-8 lg:col-start-5 max-w-[66ch]">{children}</div>
  </section>
);

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  // Nav glass is dark over the blue header, light once the plaster body is under it
  const headerRef = useRef<HTMLElement>(null);
  const [navTheme, setNavTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const onScroll = () => {
      const h = headerRef.current;
      if (h) setNavTheme(h.getBoundingClientRect().bottom > 36 ? "dark" : "light");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);

  useEffect(() => {
    if (project) document.title = `${project.title}, a case study by ${profile.name}`;
  }, [project]);

  if (!project) {
    return <NotFoundPage title="Project not found" message="That case study doesn't exist or has moved." />;
  }

  const next = projects[(index + 1) % projects.length];

  return (
    <div className="bg-plaster text-ink min-h-svh">
      <TopNav onHome={false} theme={navTheme} active="work" />

      {/* Header band */}
      <header ref={headerRef} className={`relative isolate overflow-hidden bg-blueprint text-white ${GUTTER} pt-32 pb-14 lg:pb-20`}>
        <div aria-hidden="true" className="absolute inset-0 -z-10 blueprint-grid" />
        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-10 items-end">
          <div className="lg:col-span-6">
            <p className="text-mist">{project.category}</p>
            <h1 className="display mt-3 text-[clamp(4.5rem,13vw,12rem)] text-plaster animate-rise">{project.title}</h1>
            <p className="mt-4 text-[clamp(1.35rem,2.4vw,2rem)] font-medium tracking-tight leading-tight max-w-[30ch]">
              {project.subtitle}
            </p>
          </div>
          <figure
            className={`lg:col-span-6 relative overflow-hidden rounded-[26px] aspect-[16/10] shadow-[0_40px_80px_-30px_rgb(6_14_50/0.7)] animate-rise [animation-delay:150ms] ${
              project.image.fit === "contain" ? "bg-black" : ""
            }`}
          >
            <img
              src={project.image.src}
              alt={project.image.alt}
              className={`w-full h-full ${project.image.fit === "contain" ? "object-contain p-[12%]" : "object-cover object-top"}`}
            />
            <figcaption className="glass absolute left-4 bottom-4 rounded-full px-4 py-2 text-[0.9rem] font-medium">
              {project.image.caption}
            </figcaption>
          </figure>
        </div>
      </header>

      <main className={`${GUTTER} pt-14 pb-10`}>
        {/* Summary + facts */}
        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-10 pb-14">
          <p className="lg:col-span-7 text-xl leading-[1.55] max-w-[54ch]">{project.shortDescription}</p>
          <dl className="lg:col-span-4 lg:col-start-9 grid grid-cols-[6.5rem_1fr] gap-y-2 text-[0.95rem]">
            <dt className="text-slate">Year</dt>
            <dd className="tabular">
              {project.year.replace(" - ", "–")}, {project.timeline.toLowerCase()}
            </dd>
            <dt className="text-slate">Role</dt>
            <dd>{project.role}</dd>
            <dt className="text-slate">Team</dt>
            <dd>{project.team}</dd>
            <dt className="text-slate">Status</dt>
            <dd>{project.status.replace(" / ", ", ").toLowerCase().replace(/^./, (c) => c.toUpperCase())}</dd>
            <dt className="text-slate">Stack</dt>
            <dd>{project.tags.join(", ")}</dd>
            {(project.githubUrl || project.liveUrl || project.paperUrl) && (
              <>
                <dt className="text-slate">Links</dt>
                <dd className="flex flex-wrap gap-x-4 gap-y-1">
                  {project.paperUrl && (
                    <a href={project.paperUrl} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                      IEEE paper
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                      Source code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                      Live site
                    </a>
                  )}
                </dd>
              </>
            )}
          </dl>
        </div>

        <Block title="The problem">
          <p className="text-lg leading-[1.65]">{project.problemStatement}</p>
          <h3 className="mt-8 font-semibold">What it had to do</h3>
          <ol className="mt-2 list-decimal pl-5 flex flex-col gap-2 leading-relaxed marker:text-slate">
            {project.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ol>
        </Block>

        <Block title="How it's built">
          <p className="text-lg leading-[1.65]">{project.architectureSummary}</p>
          <dl className="mt-8 flex flex-col gap-5">
            {project.systemArchitecture.map((l) => (
              <div key={l.layer} className="pl-4 border-l-2 border-blueprint">
                <dt className="font-semibold">{l.layer}</dt>
                <dd className="mt-1 text-slate leading-relaxed">{l.details}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title="Why this stack">
          <dl className="flex flex-col gap-5">
            {project.techStackDecisions.map((t) => (
              <div key={t.tech} className="grid sm:grid-cols-[11rem_1fr] gap-x-6 gap-y-1">
                <dt>
                  <span className="font-semibold">{t.tech}</span>
                  <span className="block text-sm text-slate">{t.role}</span>
                </dt>
                <dd className="leading-relaxed">{t.why}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title="What I built">
          <ul className="list-disc pl-5 flex flex-col gap-3 leading-relaxed marker:text-blueprint">
            {project.keyContributions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Block>

        <Block title="Hard problems">
          <div className="flex flex-col gap-10">
            {project.technicalChallenges.map((tc) => (
              <div key={tc.challenge}>
                <h3 className="text-lg font-semibold leading-snug">{tc.challenge}</h3>
                <p className="mt-2 leading-relaxed">{tc.solution}</p>
                <p className="mt-3 inline-block bg-blueprint text-white px-3 py-1.5 rounded-[3px] font-medium">
                  {tc.impact}
                </p>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Results">
          <ul className="list-disc pl-5 flex flex-col gap-2 leading-relaxed marker:text-blueprint">
            {project.resultsAndAchievements.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Block>
      </main>

      {/* Next project */}
      <Link
        to={`/projects/${next.slug}`}
        className={`group block bg-blueprint text-white ${GUTTER} py-14 lg:py-20`}
      >
        <span className="text-mist">Next project</span>
        <span className="display block mt-2 text-[clamp(3.5rem,10vw,8rem)] text-plaster group-hover:text-white transition-colors">
          {next.title}
        </span>
      </Link>
    </div>
  );
};
