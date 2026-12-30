import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);

  /* ---------- SAVE DRAFT ---------- */
  const saveDraft = () => {
    if (!title || !content) {
      alert("Title & content required");
      return;
    }

    const newDraft = {
      id: Date.now(),
      title,
      content,
      author: "Admin",
    };

    const existingDrafts = JSON.parse(localStorage.getItem("drafts")) || [];

    localStorage.setItem(
      "drafts",
      JSON.stringify([newDraft, ...existingDrafts])
    );

    alert("Draft saved ✍️");

    navigate("/dashboard", { replace: true });
  };

  /* ---------- PUBLISH BLOG ---------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !content || !imageFile) {
      alert("All fields required");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      const newBlog = {
        title,
        content,
        img: reader.result,
        author: "Admin",
      };

      fetch("http://localhost:5000/api/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newBlog),
      })
        .then((res) => res.json())
        .then(() => {
          alert("Blog published 🚀");
          navigate("/dashboard");
        })
        .catch((err) => console.error("Error publishing blog:", err));
    };

    reader.readAsDataURL(imageFile);
  };

  const labelClass =
    "mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted";
  const inputClass =
    "w-full border border-newsprint/30 bg-white/60 px-4 py-3 font-serif text-base text-newsprint placeholder:italic placeholder:text-newsprint-muted/70 transition focus:border-newsprint focus:bg-white focus:outline-none";

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-12">
      <header className="mb-8 border-b-2 border-newsprint pb-5">
        <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
          Composer Sheet
        </span>
        <h1 className="mt-1 font-serif text-3xl font-bold text-newsprint sm:text-4xl">
          Create New Blog
        </h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 border border-newsprint/25 bg-white/55 p-6 sm:p-8"
      >
        <div>
          <label htmlFor="blogTitle" className={labelClass}>
            Blog Title
          </label>
          <input
            id="blogTitle"
            type="text"
            placeholder="Enter a headline worthy of the front page..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`${inputClass} text-xl font-bold`}
          />
        </div>

        <div>
          <label htmlFor="coverImage" className={labelClass}>
            Cover Image
          </label>
          <div className="border border-dashed border-newsprint/40 bg-paper/70 p-4">
            <input
              id="coverImage"
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              className="w-full font-sans text-xs text-newsprint-muted file:mr-4 file:border file:border-newsprint file:bg-newsprint file:px-4 file:py-2 file:font-sans file:text-[11px] file:font-semibold file:uppercase file:tracking-[0.14em] file:text-paper hover:file:bg-crimson hover:file:border-crimson"
            />
          </div>
        </div>

        <div>
          <label htmlFor="blogContent" className={labelClass}>
            Content
          </label>
          <textarea
            id="blogContent"
            rows="9"
            placeholder="Start writing your story..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={`${inputClass} resize-y leading-relaxed`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-newsprint/20 pt-5">
          <button type="submit" className="btn-coral gap-2">
            <i className="fa-solid fa-paper-plane text-[10px]" aria-hidden="true"></i>
            Publish
          </button>

          <button type="button" onClick={saveDraft} className="btn-ink gap-2">
            <i className="fa-solid fa-floppy-disk text-[10px]" aria-hidden="true"></i>
            Save Draft
          </button>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="btn-outline-ink gap-2 sm:ml-auto"
          >
            <i className="fa-solid fa-arrow-left text-[10px]" aria-hidden="true"></i>
            Back to Desk
          </button>
        </div>
      </form>
    </section>
  );
}
