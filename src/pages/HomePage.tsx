import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { HeroSection } from "../components/sections/HeroSection";
import { WorksSection } from "../components/sections/WorksSection";
import { ExpeditionsSection } from "../components/sections/ExpeditionsSection";
import { AboutSection } from "../components/sections/AboutSection";
import { ApproachSection } from "../components/sections/ApproachSection";
import { ArsenalSection } from "../components/sections/ArsenalSection";
import { ContactSection } from "../components/sections/ContactSection";
import { Footer } from "../components/layout/Footer";
import { TopNav } from "../components/navigation/TopNav";
import { NAV_FOR_SECTION } from "../data/sections";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export const HomePage: React.FC = () => {
  useDocumentTitle("Yuvraj Gupta, software engineer");
  const { hash } = useLocation();

  // Arriving from another page with a hash (e.g. /#work): jump to that section.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  // Which section is under the floating nav: drives its highlight and its light/dark glass
  const [navState, setNavState] = useState<{ active?: string; theme: "dark" | "light" }>({ theme: "dark" });
  useEffect(() => {
    let frame = 0;
    const probeY = 36; // roughly the nav's vertical centre
    const update = () => {
      frame = 0;
      let current: HTMLElement | null = null;
      document.querySelectorAll<HTMLElement>("main section[id]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom > probeY) current = el;
      });
      if (!current) return;
      const el = current as HTMLElement;
      setNavState({
        active: NAV_FOR_SECTION[el.id],
        theme: el.dataset.nav === "light" ? "light" : "dark",
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-signal focus:text-ink font-semibold"
      >
        Skip to work
      </a>
      <TopNav active={navState.active} theme={navState.theme} />
      <main>
        <HeroSection />
        <WorksSection />
        <ExpeditionsSection />
        <AboutSection />
        <ApproachSection />
        <ArsenalSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};
