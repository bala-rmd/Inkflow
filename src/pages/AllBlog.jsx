import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AllBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        const authorBlogs = data.filter((blog) => blog.author === "Admin");
        setBlogs(authorBlogs);
      })
      .catch((err) => console.error("Error fetching blogs:", err));
  }, []);

  const toggleReadMore = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // DELETE BLOG
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/api/blogs/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setBlogs(blogs.filter((blog) => blog.id !== id));
      })
      .catch((err) => console.error("Error deleting blog:", err));
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-10 lg:py-12">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-newsprint pb-5">
        <div>
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
            Press Archive
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold text-newsprint sm:text-4xl">
            My Published Blogs
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="btn-outline-ink"
        >
          ← Back to Desk
        </button>
      </header>

      {blogs.length === 0 ? (
        <div className="border border-newsprint/25 bg-white/45 px-6 py-14 text-center">
          <p className="font-serif text-lg italic text-newsprint-muted">
            No blogs published yet.
          </p>
          <button
            type="button"
            onClick={() => navigate("/blog-editor")}
            className="btn-ink mt-5"
          >
            Write Your First Story
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {blogs.map((blog) => {
            const isExpanded = expandedId === blog.id;

            return (
              <article
                key={blog.id}
                className="grid grid-cols-1 gap-6 border border-newsprint/25 bg-white/50 p-5 transition-colors hover:border-newsprint sm:grid-cols-12"
              >
                <div className="border border-newsprint/25 bg-paper p-1 sm:col-span-4">
                  <div className="aspect-[16/11] w-full overflow-hidden bg-paper-dark sm:h-full">
                    <img
                      src={blog.img}
                      alt={blog.title}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between sm:col-span-8">
                  <div>
                    <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted">
                      Published Edition · By {blog.author || "Admin"}
                    </div>
                    <h2 className="mt-1.5 font-serif text-2xl font-bold text-newsprint sm:text-3xl">
                      {blog.title}
                    </h2>
                    <p className="mt-2.5 font-serif text-base leading-relaxed text-newsprint-body">
                      {isExpanded
                        ? blog.content
                        : `${blog.content.slice(0, 140)}...`}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-newsprint/20 pt-4">
                    <button
                      type="button"
                      onClick={() => toggleReadMore(blog.id)}
                      className="btn-ink px-4 py-2"
                    >
                      {isExpanded ? "Show Less" : "Read More"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        navigate("/blog-editor", { state: blog })
                      }
                      className="btn-outline-ink px-4 py-2"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(blog.id)}
                      className="btn-coral px-4 py-2 sm:ml-auto"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
