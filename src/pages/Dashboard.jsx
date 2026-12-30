import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard";

export default function BlogDashboard() {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [drafts, setDrafts] = useState([]);

  const deleteDraft = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this draft?"
    );
    if (!confirmDelete) return;

    fetch(`http://localhost:5000/api/drafts/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setDrafts(drafts.filter((d) => String(d.id) !== String(id)));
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
        .then(res => res.json())
        .then(data => {
          setBlogs(data.filter(b => b.userId === currentUser.id));
        })
        .catch(err => console.error("Error fetching blogs:", err));

      // Fetch Drafts
      fetch("http://localhost:5000/api/drafts")
        .then(res => res.json())
        .then(data => {
          setDrafts(data.filter(d => d.userId === currentUser.id));
        })
        .catch(err => console.error("Error fetching drafts:", err));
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
    totalCount === 0
      ? 0
      : Math.round((publishedCount / totalCount) * 100);

  return (
    <div className="dash-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">InkFlow</h2>
        <nav>
          <a className="active">Dashboard</a>
          <a onClick={() => navigate("/blog")}>Home</a>
          <a onClick={() => navigate("/AllBlog")}>My Blogs</a>
          <a onClick={() => navigate("/blog-editor")}>Create Blog</a>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="main">

        {/* TOP BAR */}
        <header className="topbar">
          <h3>Hello, {currentUser?.fullName || "User"} 👋</h3>
          <button
            className="add-btn"
            onClick={() => navigate("/blog-editor")}
          >
            + New Blog
          </button>
        </header>

        {/* STATS */}
        <section className="stats">
          <div className="stat-card">
            <h4>Total Blogs</h4>
            <p>{totalCount}</p>
          </div>

          <div className="stat-card">
            <h4>Published</h4>
            <p>{publishedCount}</p>
          </div>

          <div className="stat-card">
            <h4>Drafts</h4>
            <p>{draftCount}</p>
          </div>
        </section>

        {/* CONTENT */}
        <section className="content">

          {/* LEFT — DRAFT LIST */}
          <div className="left">
            <h4>Draft Blogs</h4>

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

          </div>

          {/* RIGHT — PROGRESS */}
          <div className="right">
            <h4>Publishing Progress</h4>

            <div className="progress">
              <div className="circle">{progress}%</div>
              <p>{publishedCount} Published Blogs</p>
            </div>
          </div>

        </section>

      </main>
    </div>
  );
}
