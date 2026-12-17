import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { profile } from "../../data/profile";
import { NAV_SECTIONS } from "../../data/sections";

interface TopNavProps {
  /** Nav item to highlight. */
  active?: string;
  /** Background under the bar: "dark" (blueprint) or "light" (plaster). */
  theme?: "dark" | "light";
  /** On the home page links are in-page anchors; elsewhere they route back home. */
  onHome?: boolean;
}

type NavLinkProps = { id: string; onHome: boolean } & React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  "data-id"?: string;
};

/** In-page anchor on the home page, router link back home elsewhere. */
const NavLink: React.FC<NavLinkProps> = ({ id, onHome, ...rest }) =>
  onHome ? <a href={`#${id}`} {...rest} /> : <Link to={`/#${id}`} {...rest} />;

/** Floating liquid-glass navigation pill. */
export const TopNav: React.FC<TopNavProps> = ({ active, theme = "dark", onHome = true }) => {
  const dark = theme === "dark";
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null);

  // Slide the glass "thumb" under the active link
  useLayoutEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      setThumb(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const muted = dark ? "text-white/75 hover:text-white" : "text-ink/65 hover:text-ink";

  return (
    <div className="fixed top-3 sm:top-4 inset-x-0 z-50 flex justify-center px-3 pointer-events-none">
      <nav
        aria-label="Main"
        className={`pointer-events-auto relative flex items-center gap-1 rounded-full p-1.5 transition-colors duration-500 ${
          dark ? "glass" : "glass-light"
        }`}
      >
        {/* Monogram */}
        {onHome ? (
          <a
            href="#top"
            aria-label={`${profile.name}, back to top`}
            className={`grid place-items-center w-10 h-10 rounded-full text-[0.8rem] font-bold tracking-tight ${
              dark ? "bg-white/15" : "bg-ink/8"
            }`}
          >
            YG
          </a>
        ) : (
          <Link
            to="/"
            aria-label={`${profile.name}, home`}
            className={`grid place-items-center w-10 h-10 rounded-full text-[0.8rem] font-bold tracking-tight ${
              dark ? "bg-white/15" : "bg-ink/8"
            }`}
          >
            YG
          </Link>
        )}

        {/* Desktop links with sliding thumb */}
        <div ref={listRef} className="relative hidden sm:flex items-center">
          {thumb && (
            <span
              aria-hidden="true"
              className={`absolute top-0 h-full rounded-full transition-[left,width,background-color] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
                dark ? "bg-white/18 shadow-[inset_0_1px_0_rgb(255_255_255/0.45)]" : "bg-white shadow-[0_2px_8px_rgb(18_23_43/0.12)]"
              }`}
              style={{ left: thumb.left, width: thumb.width }}
            />
          )}
          {NAV_SECTIONS.map((s) => (
            <NavLink
              key={s.id}
              id={s.id}
              onHome={onHome}
              data-id={s.id}
              aria-current={active === s.id ? "location" : undefined}
              className={`relative px-4 py-2 rounded-full text-[0.92rem] font-medium transition-colors ${
                active === s.id ? (dark ? "text-white" : "text-ink") : muted
              }`}
            >
              {s.label}
            </NavLink>
          ))}
        </div>

        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`ml-1 px-4 py-2 rounded-full text-[0.92rem] font-semibold transition-colors ${
            dark ? "bg-plaster text-ink hover:bg-white" : "bg-blueprint text-white hover:bg-blueprint-deep"
          }`}
        >
          Resume
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className={`sm:hidden px-4 py-2 rounded-full text-[0.92rem] font-medium cursor-pointer ${muted}`}
        >
          {open ? "Close" : "Menu"}
        </button>

        {open && (
          <div
            id="mobile-nav"
            className={`sm:hidden absolute top-[calc(100%+0.5rem)] left-0 right-0 rounded-3xl p-2 flex flex-col animate-rise [animation-duration:.35s] ${
              dark ? "glass" : "glass-light"
            }`}
          >
            {NAV_SECTIONS.map((s) => (
              <NavLink
                key={s.id}
                id={s.id}
                onHome={onHome}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-2xl text-lg font-medium ${
                  active === s.id ? (dark ? "bg-white/15" : "bg-white") : ""
                }`}
              >
                {s.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
};
