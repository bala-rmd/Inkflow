import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const countWords = (text = "") =>
  text.trim() ? text.trim().split(/\s+/).length : 0;

const getReadTime = (text = "") =>
  `${Math.max(1, Math.ceil(countWords(text) / 200))} min read`;

export default function BlogDashboard() {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [drafts, setDrafts] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");

  const deleteDraft = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this draft?"
    );
    if (!confirmDelete) return;

    fetch(`http://localhost:5000/api/drafts/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setDrafts((prev) => prev.filter((d) => String(d.id) !== String(id)));
      })
      .catch((err) => console.error("Error deleting draft:", err));
  };

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      alert("Please login to access the dashboard.");
      navigate("/login");
      return;
    }

    const loadData = () => {
      // Fetch Blogs
      fetch("http://localhost:5000/api/blogs")
        .then((res) => res.json())
        .then((data) => {
          setBlogs(data.filter((b) => b.userId === currentUser.id));
        })
        .catch((err) => console.error("Error fetching blogs:", err));

      // Fetch Drafts
      fetch("http://localhost:5000/api/drafts")
        .then((res) => res.json())
        .then((data) => {
          setDrafts(data.filter((d) => d.userId === currentUser.id));
        })
        .catch((err) => console.error("Error fetching drafts:", err));
    };

    loadData();
    window.addEventListener("focus", loadData);
    return () => window.removeEventListener("focus", loadData);
  }, [navigate]);

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const publishedCount = blogs.length;
  const draftCount = drafts.length;
  const totalCount = publishedCount + draftCount;
  const progress =
    totalCount === 0 ? 0 : Math.round((publishedCount / totalCount) * 100);

  const totalWords = useMemo(() => {
    const blogWords = blogs.reduce((sum, b) => sum + countWords(b.content), 0);
    const draftWords = drafts.reduce((sum, d) => sum + countWords(d.content), 0);
    return blogWords + draftWords;
  }, [blogs, drafts]);

  const recentEntries = useMemo(() => {
    const pubItems = blogs.map((b) => ({
      ...b,
      status: "published",
      words: countWords(b.content),
      readTime: getReadTime(b.content),
    }));
    const draftItems = drafts.map((d) => ({
      ...d,
      status: "draft",
      words: countWords(d.content),
      readTime: getReadTime(d.content),
    }));
    return [...draftItems, ...pubItems].slice(0, 6);
  }, [blogs, drafts]);

  const today = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const tabClass = (tab) =>
    `whitespace-nowrap border-b-2 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
      activeTab === tab
        ? "border-crimson text-crimson"
        : "border-transparent text-newsprint-muted hover:text-newsprint"
    }`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* MASTHEAD */}
      <header className="border-b-2 border-newsprint pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-y border-newsprint/25 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-newsprint-muted">
          <span>Newsroom Command · InkFlow Press</span>
          <span>{today}</span>
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
              Editor-in-Chief
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-newsprint sm:text-4xl">
              Welcome, {currentUser?.fullName || "Writer"}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => navigate("/blog-editor")}
            className="btn-ink"
          >
            + Compose
          </button>
        </div>
      </header>

      {/* HORIZONTAL TAB BAR */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-newsprint/25 bg-white/35 px-3 sm:gap-3 sm:px-5">
        <nav aria-label="Dashboard tabs" className="flex max-w-full flex-nowrap items-center gap-5 overflow-x-auto sm:gap-6">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={tabClass("overview")}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("published")}
            className={tabClass("published")}
          >
            Published ({publishedCount})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("drafts")}
            className={tabClass("drafts")}
          >
            Drafts ({draftCount})
          </button>
          <button
            type="button"
            onClick={() => navigate("/AllBlog")}
            className="whitespace-nowrap border-b-2 border-transparent py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted transition hover:text-newsprint"
          >
            Archive ↗
          </button>
        </nav>

        <button
          type="button"
          onClick={() => navigate("/blog")}
          className="hidden py-2 font-serif text-xs font-semibold italic text-crimson hover:underline underline-offset-4 sm:inline-block"
        >
          View Front Page →
        </button>
      </div>

      {/* 4-BOX KPI LEDGER RIBBON */}
      <section className="mt-6 grid grid-cols-2 gap-px border border-newsprint/30 bg-newsprint/25 lg:grid-cols-4">
        <div className="bg-[#fbf8f1] p-4 sm:p-5">
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-newsprint-muted">
            Total Entries
          </p>
          <p className="mt-1 font-serif text-3xl font-bold text-newsprint sm:text-4xl">
            {totalCount}
          </p>
          <p className="mt-1 font-serif text-xs italic text-newsprint-muted">
            Published &amp; in progress
          </p>
        </div>

        <div className="bg-[#fbf8f1] p-4 sm:p-5">
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-newsprint-muted">
            Published
          </p>
          <p className="mt-1 font-serif text-3xl font-bold text-crimson sm:text-4xl">
            {publishedCount}
          </p>
          <p className="mt-1 font-serif text-xs italic text-newsprint-muted">
            Live on Chronicle
          </p>
        </div>

        <div className="bg-[#fbf8f1] p-4 sm:p-5">
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-newsprint-muted">
            Drafts Ready
          </p>
          <p className="mt-1 font-serif text-3xl font-bold text-newsprint sm:text-4xl">
            {draftCount}
          </p>
          <p className="mt-1 font-serif text-xs italic text-newsprint-muted">
            Awaiting review
          </p>
        </div>

        <div className="bg-[#fbf8f1] p-4 sm:p-5">
          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-newsprint-muted">
            Words Written
          </p>
          <p className="mt-1 font-serif text-3xl font-bold text-newsprint sm:text-4xl">
            {totalWords.toLocaleString()}
          </p>
          <p className="mt-1 font-serif text-xs italic text-newsprint-muted">
            Across all editions
          </p>
        </div>
      </section>

      {/* TAB: OVERVIEW */}
      {activeTab === "overview" && (
        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left — Recent Editions */}
          <div className="border border-newsprint/25 bg-white/50 p-5 sm:p-6 lg:col-span-8">
            <div className="mb-3 flex items-center justify-between border-b-2 border-newsprint pb-2.5">
              <h2 className="font-serif text-xl font-bold text-newsprint sm:text-2xl">
                Recent Editions
              </h2>
              <button
                type="button"
                onClick={() => navigate("/AllBlog")}
                className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson hover:underline underline-offset-4"
              >
                View All →
              </button>
            </div>

            {recentEntries.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-serif text-base italic text-newsprint-muted">
                  Your press desk is empty. Start composing your first edition.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/blog-editor")}
                  className="btn-ink mt-5"
                >
                  Compose First Story
                </button>
              </div>
            ) : (
              <div className="divide-y divide-newsprint/20">
                {recentEntries.map((item) => (
                  <div
                    key={`${item.status}-${item.id}`}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`border px-1.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.14em] ${
                            item.status === "published"
                              ? "border-crimson bg-crimson/5 text-crimson"
                              : "border-newsprint/35 text-newsprint-muted"
                          }`}
                        >
                          {item.status}
                        </span>
                        <span className="truncate font-serif text-base font-bold text-newsprint sm:text-lg">
                          {item.title || "Untitled Draft"}
                        </span>
                      </div>
                      <p className="mt-1 font-sans text-[11px] text-newsprint-muted">
                        {item.words} words · {item.readTime}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          navigate("/blog-editor", { state: item })
                        }
                        className="font-serif text-xs font-semibold italic text-newsprint hover:text-crimson hover:underline underline-offset-4"
                      >
                        Edit
                      </button>
                      {item.status === "draft" ? (
                        <button
                          type="button"
                          onClick={() => deleteDraft(item.id)}
                          className="font-serif text-xs font-semibold italic text-crimson hover:underline underline-offset-4"
                        >
                          Delete
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => navigate(`/read/${item.id}`)}
                          className="font-serif text-xs font-semibold italic text-crimson hover:underline underline-offset-4"
                        >
                          Open →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right — Press Wire & Ratio */}
          <aside className="flex flex-col gap-6 lg:col-span-4">
            <div className="border border-newsprint/25 bg-white/50 p-5 sm:p-6">
              <div className="mb-4 border-b-2 border-newsprint pb-2.5">
                <h2 className="font-serif text-xl font-bold text-newsprint">
                  Press Wire
                </h2>
              </div>

              {recentEntries.length === 0 ? (
                <p className="font-serif text-sm italic text-newsprint-muted">
                  Recent drafts and publications will appear here.
                </p>
              ) : (
                <ol className="space-y-4 border-l border-newsprint/25 pl-4">
                  {recentEntries.slice(0, 4).map((item) => (
                    <li key={`wire-${item.status}-${item.id}`}>
                      <div
                        className={`font-sans text-[10px] font-bold uppercase tracking-[0.18em] ${
                          item.status === "published"
                            ? "text-crimson"
                            : "text-newsprint-muted"
                        }`}
                      >
                        {item.status === "published" ? "Published" : "Saved Draft"}
                      </div>
                      <p className="mt-0.5 font-serif text-sm text-newsprint-body">
                        <em>{item.title || "Untitled Draft"}</em>
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </div>

            <div className="border border-newsprint/25 bg-white/50 p-5 sm:p-6">
              <div className="mb-2 flex items-center justify-between font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-newsprint-muted">
                <span>Publishing Ratio</span>
                <span className="font-serif text-sm font-bold text-crimson">
                  {progress}%
                </span>
              </div>
              <div className="h-2 w-full bg-paper-rule">
                <div
                  className="h-full bg-crimson transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="mt-2 font-serif text-xs italic text-newsprint-muted">
                {publishedCount} of {totalCount} total{" "}
                {totalCount === 1 ? "entry" : "entries"} live on the Chronicle.
              </p>
            </div>
          </aside>
        </section>
      )}

      {/* TAB: PUBLISHED */}
      {activeTab === "published" && (
        <section className="mt-6 border border-newsprint/25 bg-white/50 p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between border-b-2 border-newsprint pb-2.5">
            <h2 className="font-serif text-xl font-bold text-newsprint sm:text-2xl">
              Published Editions
            </h2>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-newsprint-muted">
              {publishedCount} live
            </span>
          </div>

          {blogs.length === 0 ? (
            <p className="py-10 text-center font-serif text-base italic text-newsprint-muted">
              No published editions yet.
            </p>
          ) : (
            <div className="divide-y divide-newsprint/20">
              {blogs.map((b) => (
                <div
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-4"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-serif text-lg font-bold text-newsprint">
                      {b.title}
                    </h3>
                    <p className="mt-0.5 font-sans text-[11px] text-newsprint-muted">
                      {countWords(b.content)} words · {getReadTime(b.content)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate("/blog-editor", { state: b })}
                      className="btn-outline-ink px-3.5 py-1.5"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/read/${b.id}`)}
                      className="btn-ink px-3.5 py-1.5"
                    >
                      Read →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB: DRAFTS */}
      {activeTab === "drafts" && (
        <section className="mt-6 border border-newsprint/25 bg-white/50 p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between border-b-2 border-newsprint pb-2.5">
            <h2 className="font-serif text-xl font-bold text-newsprint sm:text-2xl">
              Draft Ledger
            </h2>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-newsprint-muted">
              {draftCount} saved
            </span>
          </div>

          {drafts.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-serif text-base italic text-newsprint-muted">
                No drafts available.
              </p>
              <button
                type="button"
                onClick={() => navigate("/blog-editor")}
                className="btn-outline-ink mt-4"
              >
                Start a Draft
              </button>
            </div>
          ) : (
            <div className="divide-y divide-newsprint/20">
              {drafts.map((d) => (
                <div
                  key={d.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-4"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-serif text-lg font-bold text-newsprint">
                      {d.title || "Untitled Draft"}
                    </h3>
                    <p className="mt-0.5 font-sans text-[11px] text-newsprint-muted">
                      {countWords(d.content)} words · {getReadTime(d.content)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate("/blog-editor", { state: d })}
                      className="btn-outline-ink px-3.5 py-1.5"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteDraft(d.id)}
                      className="btn-coral px-3.5 py-1.5"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </section>
  );
}
