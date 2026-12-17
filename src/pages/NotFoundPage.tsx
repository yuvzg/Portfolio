import React from "react";
import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { GUTTER } from "../data/sections";

interface NotFoundPageProps {
  title?: string;
  message?: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  title = "Page not found",
  message = "This page doesn't exist. The link may be wrong, or the page may have moved.",
}) => {
  useDocumentTitle(`${title}, Yuvraj Gupta`);

  return (
    <main className={`min-h-svh bg-blueprint text-white ${GUTTER} py-16 flex flex-col justify-end`}>
      <p className="display text-[clamp(7rem,30vw,22rem)] text-plaster/90">404</p>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 text-mist max-w-[48ch]">{message}</p>
      <Link
        to="/"
        className="mt-8 self-start px-6 py-3 rounded-[3px] bg-plaster text-ink font-semibold hover:bg-white transition-colors"
      >
        Go to the home page
      </Link>
    </main>
  );
};
