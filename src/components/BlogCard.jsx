import { useNavigate } from "react-router-dom";

export default function BlogCard({ blog }) {
  const navigate = useNavigate();

  const words = blog.content ? blog.content.trim().split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(words / 200));

  const handleOpen = () => navigate(`/read/${blog.id}`);

  return (
    <article
      onClick={handleOpen}
      className="group flex h-full cursor-pointer flex-col border border-newsprint/25 bg-white/40 p-4 transition-colors duration-200 hover:border-newsprint hover:bg-white/75"
    >
      <div className="border border-newsprint/25 bg-paper p-1">
        <div className="aspect-[16/10] w-full overflow-hidden bg-paper-dark">
          <img
            src={blog.img}
            alt={blog.title}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-newsprint-muted">
          <span>By {blog.author || "InkFlow"}</span>
          <span>{readTime} min read</span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-bold leading-snug text-newsprint transition-colors line-clamp-2 group-hover:text-crimson">
          {blog.title}
        </h3>

        <p className="mt-2 flex-1 font-serif text-sm leading-relaxed text-newsprint-body line-clamp-3">
          {blog.content}
        </p>

        <div className="mt-4 border-t border-newsprint/20 pt-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            className="font-serif text-sm font-semibold italic text-crimson transition hover:underline underline-offset-4"
          >
            Continue reading →
          </button>
        </div>
      </div>
    </article>
  );
}
