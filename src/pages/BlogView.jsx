import { useParams, useNavigate } from "react-router-dom";

export default function BlogView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return (
      <section className="px-4 py-16 text-center">
        <div className="mx-auto max-w-md border border-newsprint/25 bg-white/45 p-10">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
            Archive Notice
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-newsprint">
            Blog not found
          </h2>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-ink mt-6"
          >
            ← Back
          </button>
        </div>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="mb-6 flex items-center justify-between border-y border-newsprint/25 py-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson hover:underline underline-offset-4"
        >
          ← Back
        </button>
        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted">
          By {blog.author || "InkFlow"}
        </span>
      </div>

      <div className="border border-newsprint/25 bg-white/50 p-6 sm:p-10">
        {blog.img && (
          <div className="mb-8 border border-newsprint/30 bg-paper p-2">
            <div className="aspect-[16/9] w-full overflow-hidden bg-paper-dark">
              <img
                src={blog.img}
                alt={blog.title}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        )}

        <h1 className="font-serif text-3xl font-bold leading-tight text-newsprint sm:text-5xl">
          {blog.title}
        </h1>
        <div className="mt-2 border-b border-newsprint/25 pb-4 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-newsprint-muted">
          By {blog.author || "InkFlow"}
        </div>

        <p className="mt-6 whitespace-pre-line font-serif text-lg leading-[1.85] text-newsprint-body first-letter:float-left first-letter:pr-2.5 first-letter:pt-1 first-letter:font-serif first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.8] first-letter:text-crimson">
          {blog.content}
        </p>
      </div>
    </article>
  );
}
