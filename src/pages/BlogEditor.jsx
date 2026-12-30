import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function BlogEditor() {
  const navigate = useNavigate();
  const location = useLocation();

  const editingData = location.state; // draft or blog

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [drafts, setDrafts] = useState([]);
  const [blogs, setBlogs] = useState([]);

  /* LOAD DATA */
  useEffect(() => {
    const storedDrafts =
      JSON.parse(localStorage.getItem("drafts")) || [];
    const storedBlogs =
      JSON.parse(localStorage.getItem("blogs")) || [];

    setDrafts(storedDrafts);
    setBlogs(storedBlogs);

    if (editingData) {
      setTitle(editingData.title || "");
      setContent(editingData.content || "");
      setImagePreview(editingData.image || null);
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
      ...drafts.filter(
        (d) => String(d.id) !== String(newDraft.id)
      ),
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

  /*----------Delete Post---------*/
  const deletePost = () => {
    if (!editingData?.id) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    const existingBlogs =
      JSON.parse(localStorage.getItem("blogs")) || [];

    const updatedBlogs = existingBlogs.filter(
      (b) => b.id !== editingData.id
    );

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

    const updatedBlogs = [
      newBlog,
      ...blogs.filter((b) => b.id !== newBlog.id),
    ];

    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
    setBlogs(updatedBlogs);

    // remove from drafts
    const updatedDrafts = drafts.filter((d) => d.id !== newBlog.id);
    localStorage.setItem("drafts", JSON.stringify(updatedDrafts));
    setDrafts(updatedDrafts);

    alert("Blog Published 🚀");
    navigate("/blog");
  };


  return (
    <div className="editor-container">
      <h2>{editingData ? "Edit Blog" : "Blog Editor"}</h2>

      <input
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input type="file" accept="image/*" onChange={handleImageChange} />

      {imagePreview && (
        <img
          src={imagePreview}
          alt="Preview"
          style={{
            width: "100%",
            maxHeight: "250px",
            objectFit: "cover",
            borderRadius: "10px",
            marginBottom: "15px",
          }}
        />
      )}


      <textarea
        placeholder="Write content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div className="editor-actions">
        <button className="save-draft" onClick={saveDraft} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <i className="fa-solid fa-floppy-disk"></i> Save Draft
        </button>
        <button className="publish" onClick={publishBlog} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <i className="fa-solid fa-paper-plane"></i> Publish
        </button>
      </div>

      {editingData && (
        <button onClick={deletePost} style={{ color: "white", border: "none", background: "#000000", cursor: "pointer", padding: "10px 15px", marginLeft: "35px", display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <i className="fa-solid fa-trash-can"></i> Delete Blog
        </button>
      )}
      {/* DRAFT LIST */}

      <h3>Drafts</h3>
      {drafts.length === 0 ? (
        <p>No drafts available</p>
      ) : (
        drafts.map((d) => (
          <div key={d.id} className="task">
            <span>{d.title || "Untitled Draft"}</span>

            <div className="actions">
              <button onClick={() => navigate("/blog-editor", { state: d })}>
                Edit
              </button>
              <button onClick={() => deleteDraft(d.id)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}



      <button className="back-dashboard" type="button" onClick={() => navigate("/dashboard")} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'white', background: 'black', padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}>
        <i className="fa-solid fa-arrow-left"></i> Back to Dashboard
      </button>
    </div>
  );
}
