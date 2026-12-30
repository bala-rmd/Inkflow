import { useParams, useNavigate } from "react-router-dom";
import "./BlogView";

export default function BlogView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return <h2 style={{ padding: "40px" }}>Blog not found</h2>;
  }

  return (
    <div className="blog-view">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="blog-view-card">
        <img src={blog.img} alt={blog.title} />

        <div className="blog-view-content">
          <h1>{blog.title}</h1>
          <span className="author">By {blog.author}</span>

          <p>{blog.content}</p>
        </div>
      </div>
    </div>
  );
}
