import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { blogs as defaultBlogs } from "../data/blogs";
import BlogCard from "../components/BlogCard";

const getReadTime = (content = "") => {
  const words = content.trim() ? content.trim().split(/\s+/).length : 0;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
};

export default function Home2() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState("All");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const storedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];

    // only published admin blogs
    const adminBlogs = storedBlogs.filter((b) => b.author === "Admin");

    setBlogs([...adminBlogs, ...defaultBlogs]);
  }, [location.pathname]);

  const authors = useMemo(() => {
    const names = Array.from(
      new Set(blogs.map((b) => b.author).filter(Boolean))
    );
    return ["All", ...names];
  }, [blogs]);

  const query = search.trim().toLowerCase();
  const filteredBlogs = blogs.filter((blog) => {
    const authorMatch =
      selectedAuthor === "All" || blog.author === selectedAuthor;
    const searchMatch =
      !query ||
      blog.title.toLowerCase().includes(query) ||
      blog.content.toLowerCase().includes(query) ||
      (blog.author && blog.author.toLowerCase().includes(query));
    return authorMatch && searchMatch;
  });

  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const showFrontPage = !query && selectedAuthor === "All" && filteredBlogs.length > 0;
  const leadStory = showFrontPage ? filteredBlogs[0] : null;
  const sideStories = showFrontPage ? filteredBlogs.slice(1, 3) : [];
  const archiveStories = showFrontPage ? filteredBlogs.slice(3) : filteredBlogs;

  const resetFilters = () => {
    setSearch("");
    setSelectedAuthor("All");
  };

  return (
    <section className="min-h-[calc(100vh-80px)] bg-paper bg-[radial-gradient(rgba(28,25,23,0.045)_1px,transparent_0)] [background-size:18px_18px] px-4 py-8 text-newsprint sm:px-6 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-6xl">
        {/* MASTHEAD */}
        <header className="animate-fade-up">
          {/* Top edition line */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-y border-newsprint/25 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-newsprint-muted">
            <span>Vol. I · InkFlow Press</span>
            <span className="hidden sm:inline">{formattedDate}</span>
            <span>
              {blogs.length} {blogs.length === 1 ? "Edition" : "Editions"}
            </span>
          </div>

          {/* Paper title */}
          <div className="py-6 text-center sm:py-8">
            <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-newsprint sm:text-5xl lg:text-[4.25rem]">
              The InkFlow Chronicle
            </h1>
            <p className="mx-auto mt-3 max-w-xl font-serif text-sm italic text-newsprint-muted sm:text-base">
              “Where Ink Flows, Stories Are Born — every thought turns into a story worth reading.”
            </p>
          </div>

          {/* Double rule + filter/search bar */}
          <div className="border-t-2 border-newsprint">
            <div className="flex flex-col gap-3 border-y border-newsprint/25 py-3 sm:flex-row sm:items-center sm:justify-between mt-1">
              {/* Author filter tabs */}
              <nav
                aria-label="Filter stories by author"
                className="flex items-center gap-5 overflow-x-auto pb-1 sm:pb-0 font-sans text-[11px] font-semibold uppercase tracking-[0.18em]"
              >
                {authors.map((author) => {
                  const active = selectedAuthor === author;
                  return (
                    <button
                      key={author}
                      type="button"
                      onClick={() => setSelectedAuthor(author)}
                      className={`whitespace-nowrap border-b-2 pb-0.5 transition ${
                        active
                          ? "border-crimson text-crimson"
                          : "border-transparent text-newsprint-muted hover:text-newsprint"
                      }`}
                    >
                      {author === "All" ? "All Editions" : `By ${author}`}
                    </button>
                  );
                })}
              </nav>

              {/* Search input */}
              <div className="flex w-full items-center gap-2 border border-newsprint/30 bg-white/45 px-3 py-1.5 transition focus-within:border-newsprint focus-within:bg-white/80 sm:w-72">
                <i
                  className="fa-solid fa-magnifying-glass text-xs text-newsprint-muted"
                  aria-hidden="true"
                ></i>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search the archive..."
                  aria-label="Search blogs"
                  className="w-full bg-transparent font-serif text-sm text-newsprint placeholder:italic placeholder:text-newsprint-muted/75 focus:outline-none"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="text-xs font-bold text-newsprint-muted transition hover:text-crimson"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Active Filter Banner */}
        {(query || selectedAuthor !== "All") && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-newsprint/20 pb-3 font-sans text-xs uppercase tracking-[0.14em] text-newsprint-muted">
            <span>
              {filteredBlogs.length}{" "}
              {filteredBlogs.length === 1 ? "story" : "stories"} found
              {query ? ` for “${search.trim()}”` : ""}
              {selectedAuthor !== "All" ? ` · By ${selectedAuthor}` : ""}
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-crimson underline-offset-4 hover:underline"
            >
              Reset Archive
            </button>
          </div>
        )}

        {/* EMPTY STATE */}
        {filteredBlogs.length === 0 ? (
          <div className="mx-auto my-14 max-w-lg border border-newsprint/25 bg-white/40 px-6 py-14 text-center">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-crimson">
              Archive Notice
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-newsprint">
              No stories match your search
            </h2>
            <p className="mt-2 font-serif text-sm italic text-newsprint-muted">
              Try a broader term or return to the front page edition.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 border border-newsprint bg-newsprint px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-paper transition hover:bg-crimson hover:border-crimson"
            >
              Return to Front Page
            </button>
          </div>
        ) : (
          <>
            {/* FRONT PAGE LEAD + SIDE COLUMN */}
            {showFrontPage && leadStory && (
              <div className="mt-8 grid grid-cols-1 gap-8 border-b-2 border-newsprint pb-10 lg:grid-cols-12">
                {/* Lead Story */}
                <article
                  onClick={() => navigate(`/read/${leadStory.id}`)}
                  className="group cursor-pointer lg:col-span-7 lg:border-r lg:border-newsprint/25 lg:pr-8"
                >
                  <div className="mb-2 flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
                    <span>Lead Story</span>
                    <span className="h-px flex-1 bg-newsprint/20"></span>
                    <span className="text-newsprint-muted">
                      {getReadTime(leadStory.content)}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl font-bold leading-tight text-newsprint transition-colors group-hover:text-crimson sm:text-4xl lg:text-5xl">
                    {leadStory.title}
                  </h2>

                  <div className="mt-5 border border-newsprint/30 bg-white/50 p-1.5">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-paper-dark">
                      <img
                        src={leadStory.img}
                        alt={leadStory.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <p className="mt-4 font-serif text-base leading-relaxed text-newsprint-body line-clamp-3 sm:text-lg">
                    {leadStory.content}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-newsprint/20 pt-3">
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted">
                      By {leadStory.author || "InkFlow"}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/read/${leadStory.id}`);
                      }}
                      className="font-serif text-sm font-semibold italic text-crimson transition hover:underline underline-offset-4"
                    >
                      Continue reading →
                    </button>
                  </div>
                </article>

                {/* Side Column */}
                {sideStories.length > 0 && (
                  <aside className="flex flex-col justify-between divide-y divide-newsprint/25 lg:col-span-5">
                    {sideStories.map((story) => (
                      <article
                        key={story.id}
                        onClick={() => navigate(`/read/${story.id}`)}
                        className="group cursor-pointer py-6 first:pt-0 last:pb-0"
                      >
                        <div className="mb-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-newsprint-muted">
                          By {story.author || "InkFlow"} ·{" "}
                          {getReadTime(story.content)}
                        </div>

                        <div className="flex items-start justify-between gap-3 sm:grid sm:grid-cols-12 sm:gap-4">
                          <div className="min-w-0 flex-1 sm:col-span-7">
                            <h3 className="font-serif text-xl font-bold leading-snug text-newsprint transition-colors group-hover:text-crimson sm:text-2xl">
                              {story.title}
                            </h3>
                            <p className="mt-1.5 font-serif text-xs leading-relaxed text-newsprint-body line-clamp-2 sm:mt-2 sm:text-sm sm:line-clamp-3">
                              {story.content}
                            </p>
                          </div>

                          <div className="w-24 shrink-0 border border-newsprint/25 bg-white/50 p-1 sm:col-span-5 sm:w-auto">
                            <div className="aspect-[4/3] w-full overflow-hidden bg-paper-dark">
                              <img
                                src={story.img}
                                alt={story.title}
                                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/read/${story.id}`);
                            }}
                            className="font-serif text-xs font-semibold italic text-crimson transition hover:underline underline-offset-4"
                          >
                            Continue reading →
                          </button>
                        </div>
                      </article>
                    ))}
                  </aside>
                )}
              </div>
            )}

            {/* ARCHIVE / FILTERED GRID */}
            {archiveStories.length > 0 && (
              <div className="mt-8">
                {showFrontPage && (
                  <div className="mb-6 flex items-center gap-4">
                    <h2 className="whitespace-nowrap font-sans text-xs font-bold uppercase tracking-[0.22em] text-newsprint">
                      From The Archive
                    </h2>
                    <span className="h-px flex-1 bg-newsprint/25"></span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {archiveStories.map((blog, index) => (
                    <div
                      key={blog.id}
                      className="h-full opacity-0 animate-card-fade"
                      style={{ animationDelay: `${Math.min(index * 70, 350)}ms` }}
                    >
                      <BlogCard blog={blog} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Colophon footer line */}
        <footer className="mt-12 border-t border-newsprint/25 pt-4 text-center font-sans text-[11px] uppercase tracking-[0.2em] text-newsprint-muted">
          End of Front Page Edition · The InkFlow Chronicle
        </footer>
      </div>
    </section>
  );
}
