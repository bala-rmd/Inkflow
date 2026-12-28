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

  const existingDrafts =
    JSON.parse(localStorage.getItem("drafts")) || [];

  localStorage.setItem(
    "drafts",
    JSON.stringify([newDraft, ...existingDrafts])
  );

  alert("Draft saved ✍️");

  navigate("/dashboard",{ replace: true });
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

  return (
    <div className="create-blog">
      <header className="create-header">
        <h2>Create New Blog</h2>
      </header>

      <form onSubmit={handleSubmit} className="blog-form">
        <label>Blog Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Cover Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />

        <label>Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="action-buttons">
          {/* ✅ ONLY publish submits form */}
          <button className="publish" type="submit" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <i className="fa-solid fa-paper-plane"></i> Publish
          </button>

          {/* ✅ draft does NOT submit */}
          <button
            className="save-draft"
            type="button"
            onClick={saveDraft}
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          >
            <i className="fa-solid fa-floppy-disk"></i> Save Draft
          </button>
        </div>

        {/* ✅ back button */}
        <button
          className="back-dashboard"
          type="button"
          onClick={() => navigate("/dashboard")}
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <i className="fa-solid fa-arrow-left"></i> Back to Dashboard
        </button>
      </form>
    </div>
  );
}
