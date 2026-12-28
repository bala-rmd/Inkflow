import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { blogs as defaultBlogs } from "../data/blogs";
import BlogCard from "../components/BlogCard";

export default function Home2() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const location = useLocation();

  useEffect(() => {
    const storedBlogs =
      JSON.parse(localStorage.getItem("blogs")) || [];

    // only published admin blogs
    const adminBlogs = storedBlogs.filter(
      (b) => b.author === "Admin"
    );

    setBlogs([...adminBlogs, ...defaultBlogs]);
  }, [location.pathname]);

  // 🔍 SEARCH FILTER
  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="home">

      {/* HERO */}
      <div className="hero-home">
        <h1>Where Ink Flows,Stories Are Born</h1>
        <p>
          Every thought begins as a drop of ink — here, it turns into a story worth reading.
        </p>

        {/* SEARCH */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>
      </div>

      {/* BLOG GRID */}
      <div className="news-grid">
        {filteredBlogs.length === 0 ? (
          <p>No blogs found</p>
        ) : (
          filteredBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))
        )}
      </div>

    </section>
  );
}
