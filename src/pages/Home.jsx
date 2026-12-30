import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-6xl">
        {/* Edition bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-y border-newsprint/25 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-newsprint-muted">
          <span>Vol. I · Special Opening Edition</span>
          <span className="hidden sm:inline">{today}</span>
          <span>InkFlow Press</span>
        </div>

        {/* Hero Split */}
        <div className="mt-8 grid grid-cols-1 items-center gap-10 border-b-2 border-newsprint pb-12 lg:grid-cols-12">
          <div className="animate-fade-up space-y-6 lg:col-span-7 lg:border-r lg:border-newsprint/25 lg:pr-10">
            <span className="inline-block border-b-2 border-crimson pb-1 font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-crimson">
              Independent Literary Journal
            </span>

            <h1 className="font-serif text-3xl font-bold leading-[1.1] tracking-tight text-newsprint sm:text-5xl lg:text-6xl">
              Start writing,{" "}
              <span className="italic font-normal text-newsprint-body">
                even if it’s messy.
              </span>
            </h1>

            <p className="max-w-xl font-serif text-base leading-relaxed text-newsprint-muted sm:text-lg">
              Because every great story begins with flowing ink — publish thoughts,
              essays, and stories on a calm, timeless canvas built for reading.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                className="btn-ink w-full sm:w-auto"
                onClick={() => navigate("/blog")}
              >
                Read The Chronicle →
              </button>
              <button
                type="button"
                className="btn-outline-ink w-full sm:w-auto"
                onClick={() => navigate("/login")}
              >
                Join As Writer
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-newsprint/30 bg-white/50 p-2">
              <div className="aspect-square w-full overflow-hidden border border-newsprint/20 bg-paper-dark">
                <img
                  src="/logo.png"
                  alt="InkFlow Press"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <p className="mt-2 text-center font-serif text-xs italic text-newsprint-muted">
                Fig. 1 — The InkFlow Press Emblem, Est. {new Date().getFullYear()}
              </p>
            </div>
          </div>
        </div>

        {/* Three Editorial Pillars */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-newsprint/20 sm:mt-10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-5 first:pt-0 sm:px-6 sm:py-0 sm:first:pl-0">
            <span className="font-serif text-3xl font-bold text-crimson">01</span>
            <h2 className="mt-2 font-serif text-xl font-bold text-newsprint">
              Distraction-Free Writing
            </h2>
            <p className="mt-1.5 font-serif text-sm leading-relaxed text-newsprint-muted">
              Draft, refine, and save ideas straight to your editorial desk before publishing.
            </p>
          </div>
          <div className="py-5 sm:px-6 sm:py-0">
            <span className="font-serif text-3xl font-bold text-crimson">02</span>
            <h2 className="mt-2 font-serif text-xl font-bold text-newsprint">
              Timeless Typography
            </h2>
            <p className="mt-1.5 font-serif text-sm leading-relaxed text-newsprint-muted">
              Classic broadsheet columns, crisp hairline rules, and serif prose crafted to be finished.
            </p>
          </div>
          <div className="py-5 last:pb-0 sm:px-6 sm:py-0 sm:last:pr-0">
            <span className="font-serif text-3xl font-bold text-crimson">03</span>
            <h2 className="mt-2 font-serif text-xl font-bold text-newsprint">
              Your Own Archive
            </h2>
            <p className="mt-1.5 font-serif text-sm leading-relaxed text-newsprint-muted">
              Search, filter by author, and manage every published edition from one place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
