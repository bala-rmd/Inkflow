import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { blogs as defaultBlogs } from "../data/blogs";

export default function ReadMore() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);

  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const storedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
  const allBlogs = [...storedBlogs, ...defaultBlogs];

  const blog = allBlogs.find((b) => String(b.id) === String(id));

  if (!blog) {
    return <h2 style={{ padding: "40px" }}>Blog not found</h2>;
  }

  const paragraphs = blog.content.split(/\n+/);
  const displayedParagraphs = isExpanded ? paragraphs : paragraphs.slice(0, 3);

  return (
    <div className="readmore-container minimal-theme">
      {/* Progress Bar */}
      <div 
        className="reading-progress-bar" 
        style={{ width: `${scrollProgress}%` }}
      ></div>

      <div className="asymmetrical-content-wrapper">
        <div className="asymmetrical-inner">
          {/* ASYMMETRICAL HERO SECTION */}
          <div className="unique-hero">
            <div className="hero-text-block">
              <span className="category-tag">Insight</span>
              <h1 className="hero-title">{blog.title}</h1>
              <div className="hero-meta">
                <span className="author-name">By {blog.author}</span>
                <span className="divider">•</span>
                <span className="read-date">March 16, 2024</span>
              </div>
            </div>
            {blog.img && (
              <div className="hero-image-block">
                <img src={blog.img} alt={blog.title} />
              </div>
            )}
          </div>

          <div className="content-side-layout">
            <div className="sidebar-meta">
              <div className="sticky-meta">
                <div className="vertical-line"></div>
                <span className="read-time">{Math.ceil(blog.content.split(/\s+/).length / 200)} min read</span>
                <div className="share-mini-side">
                  <button className="share-icon-mini">𝕏</button>
                  <button className="share-icon-mini">in</button>
                </div>
              </div>
            </div>

            {/* CONTENT SECTION */}
            <div className="main-content-area">
              <div className={`readmore-body ${!isExpanded ? "content-truncated" : ""}`}>
                {displayedParagraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? "first-paragraph" : ""}>
                    {paragraph}
                  </p>
                ))}
                
                {!isExpanded && paragraphs.length > 3 && (
                  <div className="readmore-fade-overlay">
                    <button 
                      className="continue-reading-btn" 
                      onClick={() => setIsExpanded(true)}
                    >
                      Continue to read more
                      <span className="arrow-down">↓</span>
                    </button>
                  </div>
                )}
              </div>
              
              <div className="article-footer">
                <button className="back-btn-premium" onClick={() => navigate("/blog")}>
                  <span className="arrow">←</span> Back to Stories
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}