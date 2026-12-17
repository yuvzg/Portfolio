import React from "react";
import { expeditions, internships } from "../../data/experience";
import { GUTTER } from "../../data/sections";

export const ExpeditionsSection: React.FC = () => {
  return (
    <section
      id="experience"
      data-nav="dark"
      aria-labelledby="experience-heading"
      className={`relative isolate bg-blueprint text-white ${GUTTER} pt-24 lg:pt-32 pb-24 lg:pb-0 grid lg:grid-cols-12 gap-x-10`}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 blueprint-grid opacity-60" />

      <div className="lg:col-span-7 lg:pb-32">
        <h2 id="experience-heading" className="display text-[clamp(3.5rem,9vw,8rem)]">
          Experience
        </h2>

        {/* Internship */}
        <h3 className="mt-14 text-xl font-semibold tracking-tight">Internship</h3>
        <div className="mt-5 grid gap-4 max-w-[44rem]">
          {internships.map((job) => (
            <article key={job.company} className="glass relative rounded-3xl p-6">
              <h4 className="text-2xl font-semibold tracking-tight">{job.company}</h4>
              <p className="text-signal font-semibold">{job.role}</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[0.97rem] leading-relaxed list-disc pl-4 marker:text-white/50">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mt-4 text-[0.85rem] text-mist">{job.stack}</p>
            </article>
          ))}
        </div>

        {/* Research, competitions, leadership */}
        <h3 className="mt-16 text-xl font-semibold tracking-tight">Research, competitions and team</h3>
        <ol className="mt-4">
          {expeditions.map((item) => (
            <li
              key={item.number}
              className="grid grid-cols-[3.5rem_1fr] sm:grid-cols-[3.5rem_8rem_1fr] gap-x-5 gap-y-1 border-t border-white/25 py-6"
            >
              <img
                src={item.logo}
                alt=""
                width={56}
                height={56}
                loading="lazy"
                className="row-span-2 sm:row-span-1 w-14 h-14 rounded-2xl object-cover bg-white p-1 shadow-[0_8px_20px_-8px_rgb(6_14_50/0.6)]"
              />
              <span className="tabular text-mist font-medium sm:pt-1">{item.date}</span>
              <div className="col-start-2 sm:col-start-3 sm:row-start-1">
                <h4 className="text-xl font-semibold tracking-tight">{item.organization}</h4>
                <p className="text-signal font-semibold">{item.achievement}</p>
                <p className="text-mist text-[0.95rem]">
                  {item.fullName}, {item.location}
                </p>
                {item.description && <p className="mt-3 leading-relaxed max-w-[60ch]">{item.description}</p>}
                {item.link && (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block link font-semibold"
                  >
                    {item.link.label}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Below lg the bust closes the section, standing on its bottom edge */}
      <div className="lg:hidden flex justify-end -mb-24 -mr-6 sm:-mr-10 mt-6" aria-hidden="true">
        <img
          src="/images/corinthian-warrior.webp"
          alt=""
          width={1040}
          height={1512}
          loading="lazy"
          className="w-[78vw] sm:w-[56vw] max-w-[480px] h-auto drop-shadow-[0_30px_40px_rgba(10,20,60,0.45)]"
        />
      </div>

      {/* Warrior bust stays in view beside the timeline (desktop only) */}
      <div className="hidden lg:block lg:col-span-5" aria-hidden="true">
        <div className="sticky top-0 h-svh flex items-end justify-end">
          <img
            src="/images/corinthian-warrior.webp"
            alt=""
            width={1040}
            height={1512}
            loading="lazy"
            className="h-[82svh] max-h-[860px] w-auto object-contain object-bottom drop-shadow-[0_30px_40px_rgba(10,20,60,0.45)]"
          />
        </div>
      </div>
    </section>
  );
};
