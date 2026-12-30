import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { blogs as defaultBlogs } from "../data/blogs";

export default function ReadMore() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        setScrollProgress(100);
        return;
      }
      const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const storedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
  const allBlogs = [...storedBlogs, ...defaultBlogs];
  const blog = allBlogs.find((b) => String(b.id) === String(id));

  if (!blog) {
    return (
      <section className="px-4 py-16 text-center">
        <div className="mx-auto max-w-md border border-newsprint/25 bg-white/45 p-10">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
            Archive Notice
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-newsprint">
            Edition not found
          </h2>
          <button
            type="button"
            onClick={() => navigate("/blog")}
            className="btn-ink mt-6"
          >
            ← Return to Chronicle
          </button>
        </div>
      </section>
    );
  }

  const paragraphs = blog.content.split(/\n+/).filter(Boolean);
  const displayedParagraphs = isExpanded ? paragraphs : paragraphs.slice(0, 3);
  const wordCount = blog.content.trim().split(/\s+/).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <article className="relative pb-16">
      {/* Crimson Reading Progress Bar */}
      <div className="fixed left-0 top-0 z-50 h-1 w-full bg-paper-rule/50">
        <div
          className="h-full bg-crimson transition-[width] duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        {/* Top edition strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-y border-newsprint/25 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-newsprint-muted">
          <button
            type="button"
            onClick={() => navigate("/blog")}
            className="text-crimson transition hover:underline underline-offset-4"
          >
            ← Back to Chronicle
          </button>
          <span>{readTime} min read</span>
        </div>

        {/* Hero Header */}
        <header className="mt-8 border-b-2 border-newsprint pb-8 text-center">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-crimson">
            Featured Essay
          </span>
          <h1 className="mx-auto mt-3 max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight text-newsprint sm:text-5xl lg:text-6xl">
            {blog.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 font-sans text-xs uppercase tracking-[0.18em] text-newsprint-muted">
            <span>By {blog.author || "InkFlow"}</span>
            <span aria-hidden="true">•</span>
            <span>{wordCount} words</span>
          </div>
        </header>

        {/* Framed Cover Image */}
        {blog.img && (
          <figure className="mx-auto mt-8 max-w-4xl border border-newsprint/30 bg-white/50 p-2">
            <div className="aspect-[16/9] w-full overflow-hidden bg-paper-dark">
              <img
                src={blog.img}
                alt={blog.title}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-2 text-center font-serif text-xs italic text-newsprint-muted">
              Archive photograph — {blog.title}
            </figcaption>
          </figure>
        )}

        {/* Body Layout */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-12">
          {/* Left Sticky Rail */}
          <aside className="md:col-span-3">
            <div className="flex items-center justify-between gap-4 border-b border-newsprint/20 pb-4 md:sticky md:top-24 md:flex-col md:items-start md:border-b-0 md:border-r md:pb-0 md:pr-6">
              <div>
                <div className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-newsprint-muted">
                  Author
                </div>
                <div className="mt-0.5 font-serif text-base font-bold text-newsprint">
                  {blog.author || "InkFlow"}
                </div>
              </div>

              <div className="hidden h-px w-10 bg-newsprint/25 md:block"></div>

              <div>
                <div className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-newsprint-muted">
                  Length
                </div>
                <div className="mt-0.5 font-serif text-sm italic text-newsprint-body">
                  {readTime} min read
                </div>
              </div>

              <div className="flex items-center gap-2 md:pt-2">
                <button
                  type="button"
                  aria-label="Share on X"
                  className="flex h-8 w-8 items-center justify-center border border-newsprint/30 bg-white/40 font-serif text-xs text-newsprint transition hover:border-newsprint hover:bg-newsprint hover:text-paper"
                >
                  𝕏
                </button>
                <button
                  type="button"
                  aria-label="Share on LinkedIn"
                  className="flex h-8 w-8 items-center justify-center border border-newsprint/30 bg-white/40 font-serif text-xs text-newsprint transition hover:border-newsprint hover:bg-newsprint hover:text-paper"
                >
                  in
                </button>
              </div>
            </div>
          </aside>

          {/* Main Prose */}
          <div className="md:col-span-9">
            <div className="relative space-y-6 font-serif text-lg leading-[1.85] text-newsprint-body sm:text-[1.2rem]">
              {displayedParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "first-letter:float-left first-letter:pr-2.5 first-letter:pt-1 first-letter:font-serif first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-crimson"
                      : ""
                  }
                >
                  {paragraph}
                </p>
              ))}

              {!isExpanded && paragraphs.length > 3 && (
                <div className="flex items-end bg-gradient-to-t from-paper via-paper/90 to-transparent pt-16 pb-2">
                  <button
                    type="button"
                    onClick={() => setIsExpanded(true)}
                    className="btn-ink"
                  >
                    Continue reading full essay ↓
                  </button>
                </div>
              )}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-newsprint pt-6">
              <button
                type="button"
                onClick={() => navigate("/blog")}
                className="btn-outline-ink"
              >
                ← Back to Stories
              </button>
              <span className="font-serif text-xs italic text-newsprint-muted">
                The InkFlow Chronicle · End of Essay
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
