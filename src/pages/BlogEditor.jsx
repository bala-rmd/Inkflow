import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function BlogEditor() {
  const navigate = useNavigate();
  const location = useLocation();

  const editingData = location.state; // draft or blog

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [drafts, setDrafts] = useState([]);
  const [blogs, setBlogs] = useState([]);

  /* LOAD DATA */
  useEffect(() => {
    const storedDrafts = JSON.parse(localStorage.getItem("drafts")) || [];
    const storedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];

    setDrafts(storedDrafts);
    setBlogs(storedBlogs);

    if (editingData) {
      setTitle(editingData.title || "");
      setContent(editingData.content || "");
      setImagePreview(editingData.image || editingData.img || null);
    }
  }, [editingData]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result); // base64
    };
    reader.readAsDataURL(file);
  };

  /* -------- SAVE DRAFT -------- */
  const saveDraft = () => {
    if (!title || !content) return alert("Fill all fields");

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const newDraft = {
      id: editingData?.id || Date.now(),
      title,
      content,
      image: imagePreview,
      userId: currentUser?.id,
    };

    const updatedDrafts = [
      newDraft,
      ...drafts.filter((d) => String(d.id) !== String(newDraft.id)),
    ];

    setDrafts(updatedDrafts);
    localStorage.setItem("drafts", JSON.stringify(updatedDrafts));

    alert("Draft Saved ✍️");
    navigate("/dashboard");
  };

  /* -------- DELETE DRAFT -------- */
  const deleteDraft = (id) => {
    const updated = drafts.filter((d) => d.id !== id);
    setDrafts(updated);
    localStorage.setItem("drafts", JSON.stringify(updated));
  };

  /* -------- DELETE POST -------- */
  const deletePost = () => {
    if (!editingData?.id) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );
    if (!confirmDelete) return;

    const existingBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    const updatedBlogs = existingBlogs.filter((b) => b.id !== editingData.id);
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));

    alert("Blog deleted 🗑️");
    navigate("/dashboard");
  };

  /* -------- PUBLISH BLOG -------- */
  const publishBlog = () => {
    if (!title || !content) return alert("Fill all fields");

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const newBlog = {
      id: editingData?.id || Date.now(),
      title,
      content,
      img: imagePreview || "/default-blog-image.jpg",
      author: currentUser?.fullName || "Admin",
      source: "user",
      userId: currentUser?.id,
      isPublic: true,
    };

    const updatedBlogs = [newBlog, ...blogs.filter((b) => b.id !== newBlog.id)];
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
    setBlogs(updatedBlogs);

    // remove from drafts
    const updatedDrafts = drafts.filter((d) => d.id !== newBlog.id);
    localStorage.setItem("drafts", JSON.stringify(updatedDrafts));
    setDrafts(updatedDrafts);

    alert("Blog Published 🚀");
    navigate("/blog");
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-12">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-newsprint pb-5">
        <div>
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
            Newsroom Composer
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold text-newsprint sm:text-4xl">
            {editingData ? "Edit Edition" : "Blog Editor"}
          </h1>
        </div>
        <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted">
          {wordCount} words · {readTime} min read
        </div>
      </header>

      {/* Main Editor Sheet */}
      <div className="space-y-6 border border-newsprint/25 bg-white/55 p-6 sm:p-8">
        <div>
          <label
            htmlFor="editorTitle"
            className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted"
          >
            Headline
          </label>
          <input
            id="editorTitle"
            placeholder="Give your story a compelling headline..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border-b-2 border-newsprint/25 bg-transparent pb-2 font-serif text-2xl font-bold text-newsprint placeholder:italic placeholder:text-newsprint-muted/60 focus:border-newsprint focus:outline-none sm:text-3xl"
          />
        </div>

        <div>
          <label
            htmlFor="editorImage"
            className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted"
          >
            Cover Photograph
          </label>
          <div className="border border-dashed border-newsprint/40 bg-paper/70 p-4">
            <input
              id="editorImage"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full font-sans text-xs text-newsprint-muted file:mr-4 file:border file:border-newsprint file:bg-newsprint file:px-4 file:py-2 file:font-sans file:text-[11px] file:font-semibold file:uppercase file:tracking-[0.14em] file:text-paper hover:file:bg-crimson hover:file:border-crimson"
            />
          </div>

          {imagePreview && (
            <div className="mt-4 border border-newsprint/30 bg-paper p-2">
              <img
                src={imagePreview}
                alt="Preview"
                className="max-h-64 w-full object-cover object-center"
              />
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="editorContent"
            className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted"
          >
            Manuscript Body
          </label>
          <textarea
            id="editorContent"
            rows="9"
            placeholder="Write your essay here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full resize-y border border-newsprint/25 bg-white/60 p-4 font-serif text-base leading-relaxed text-newsprint placeholder:italic placeholder:text-newsprint-muted/70 focus:border-newsprint focus:bg-white focus:outline-none sm:text-lg"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-newsprint/20 pt-5">
          <button type="button" onClick={saveDraft} className="btn-ink gap-2">
            <i className="fa-solid fa-floppy-disk text-[10px]" aria-hidden="true"></i>
            Save Draft
          </button>

          <button
            type="button"
            onClick={publishBlog}
            className="btn-coral gap-2"
          >
            <i className="fa-solid fa-paper-plane text-[10px]" aria-hidden="true"></i>
            Publish
          </button>

          {editingData && (
            <button
              type="button"
              onClick={deletePost}
              className="btn-outline-ink gap-2 border-crimson text-crimson hover:bg-crimson hover:text-paper"
            >
              <i className="fa-solid fa-trash-can text-[10px]" aria-hidden="true"></i>
              Delete Blog
            </button>
          )}

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="btn-outline-ink gap-2 sm:ml-auto"
          >
            <i className="fa-solid fa-arrow-left text-[10px]" aria-hidden="true"></i>
            Back to Desk
          </button>
        </div>
      </div>

      {/* DRAFT LEDGER */}
      <div className="mt-10 border border-newsprint/25 bg-white/45 p-6">
        <div className="flex items-center justify-between border-b border-newsprint/25 pb-3">
          <h3 className="font-serif text-xl font-bold text-newsprint">
            Saved Drafts
          </h3>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-newsprint-muted">
            {drafts.length} {drafts.length === 1 ? "draft" : "drafts"}
          </span>
        </div>

        {drafts.length === 0 ? (
          <p className="py-6 text-center font-serif text-sm italic text-newsprint-muted">
            No drafts available.
          </p>
        ) : (
          <div className="divide-y divide-newsprint/20">
            {drafts.map((d) => (
              <div
                key={d.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3.5"
              >
                <span className="font-serif text-base font-semibold text-newsprint">
                  {d.title || "Untitled Draft"}
                </span>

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
      </div>
    </section>
  );
}
