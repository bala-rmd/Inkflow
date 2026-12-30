import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t-2 border-newsprint bg-paper-dark/60 text-newsprint">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-newsprint/20 pb-6 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-2xl font-bold tracking-tight text-newsprint">
              The InkFlow Chronicle
            </h3>
            <p className="mt-1 font-serif text-sm italic text-newsprint-muted">
              Write. Share. Inspire. — Independent Press
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted">
            <Link to="/" className="transition hover:text-crimson">
              Home
            </Link>
            <Link to="/blog" className="transition hover:text-crimson">
              Journal
            </Link>
            <Link to="/dashboard" className="transition hover:text-crimson">
              Editorial Desk
            </Link>
          </nav>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-2 text-center font-sans text-[11px] uppercase tracking-[0.16em] text-newsprint-muted sm:flex-row">
          <p>© {new Date().getFullYear()} InkFlow Press</p>
          <span>All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
