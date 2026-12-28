import { useNavigate } from "react-router-dom";
import "./BlogCard";

export default function BlogCard({ blog }) {
  const navigate = useNavigate();

  return (
    <div className="blog-card">
      <div className="blog-image">
        <img src={blog.img} alt={blog.title} />
      </div>

      <div className="blog-body">
        <h3>{blog.title}</h3>

        <p className="preview">
          {blog.content.slice(0, 120)}...
        </p>

        {/* ONLY Read More button */}
        <button
          className="read-btn"
          onClick={() => navigate(`/read/${blog.id}`)}
        >
          Read More →
        </button>
      </div>
    </div>
  );
}
