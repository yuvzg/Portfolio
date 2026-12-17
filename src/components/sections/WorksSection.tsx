import React from "react";
import { Link } from "react-router-dom";
import { projects, type ProjectCaseStudy } from "../../data/projects";
import { GUTTER } from "../../data/sections";

const Media: React.FC<{ project: ProjectCaseStudy }> = ({ project }) => {
  const { image } = project;
  const contain = image.fit === "contain";
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`group relative block overflow-hidden rounded-[22px] aspect-[16/10] shadow-[0_30px_60px_-30px_rgb(18_23_43/0.55)] ${
        contain ? "bg-black" : "bg-plaster-dim"
      }`}
      aria-label={`${project.title} case study`}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
          contain ? "object-contain p-[12%]" : "object-cover object-top"
        }`}
      />
      {/* Glass caption */}
      <span className="glass absolute left-4 bottom-4 rounded-full px-4 py-2 text-[0.9rem] font-medium">
        {image.caption}
      </span>
      <span className="glass absolute right-4 bottom-4 rounded-full px-4 py-2 text-[0.9rem] font-semibold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 transition-all duration-300">
        Read the case study
      </span>
    </Link>
  );
};

export const WorksSection: React.FC = () => {
  return (
    <section
      id="work"
      data-nav="light"
      aria-labelledby="work-heading"
      className={`bg-plaster text-ink ${GUTTER} py-24 lg:py-32`}
    >
      <div className="grid lg:grid-cols-12 gap-x-10">
        <h2 id="work-heading" className="display text-[clamp(3.5rem,9vw,8rem)] lg:col-span-7">
          Selected work
        </h2>
        <p className="mt-6 lg:mt-0 lg:col-span-4 lg:col-start-9 self-end text-slate max-w-[42ch]">
          A robot that navigates on its own, a paid webinar platform, and an AI-assisted LaTeX editor.
          Each one has a longer write-up.
        </p>
      </div>

      <div className="mt-16 lg:mt-20">
        {projects.map((project, i) => (
          <article
            key={project.slug}
            className="grid lg:grid-cols-12 gap-x-10 gap-y-8 border-t-2 border-ink py-10 lg:py-14"
          >
            {/* Text */}
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
              <p className="text-slate text-[0.95rem]">{project.category}</p>
              <h3 className="display mt-2 text-[clamp(3rem,6vw,5.25rem)]">
                <Link to={`/projects/${project.slug}`} className="hover:text-blueprint transition-colors">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-3 text-lg font-medium leading-snug max-w-[36ch]">{project.subtitle}</p>
              <p className="mt-5 leading-relaxed max-w-[58ch]">{project.shortDescription}</p>
              <p className="mt-4 text-slate leading-relaxed max-w-[58ch]">
                <span className="font-semibold text-ink">What I did: </span>
                {project.myContribution}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                {project.tags.map((t) => (
                  <li key={t} className="px-2.5 py-1 rounded-full bg-white/70 border border-ink/10 text-[0.82rem]">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
                <Link to={`/projects/${project.slug}`} className="link text-blueprint">
                  Read the case study
                </Link>
                {project.paperUrl && (
                  <a href={project.paperUrl} target="_blank" rel="noopener noreferrer" className="link">
                    Paper on IEEE Xplore
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="link">
                    Source code
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link">
                    Live site
                  </a>
                )}
              </div>
            </div>

            {/* Media + key facts */}
            <div className={`lg:col-span-6 ${i % 2 ? "lg:order-1" : "lg:col-start-7"}`}>
              <Media project={project} />
              <dl className="mt-5 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-1.5 text-[0.95rem]">
                <dt className="text-slate">Year</dt>
                <dd className="tabular">{project.year.replace(" - ", "–")}</dd>
                <dt className="text-slate">Role</dt>
                <dd>{project.role}</dd>
                {project.technicalSpecs.slice(0, 2).map((spec) => (
                  <React.Fragment key={spec.label}>
                    <dt className="text-slate">{spec.label}</dt>
                    <dd className="tabular">{spec.value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
