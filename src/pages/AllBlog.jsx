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
                const authorBlogs = data.filter(
                    (blog) => blog.author === "Admin"
                );
                setBlogs(authorBlogs);
            })
            .catch((err) => console.error("Error fetching blogs:", err));
    }, []);

    const toggleReadMore = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    // ✅ DELETE BLOG
    const handleDelete = (id) => {
        fetch(`http://localhost:5000/api/blogs/${id}`, {
            method: "DELETE",
        })
            .then(() => {
                setBlogs(blogs.filter((blog) => blog.id !== id));
            })
            .catch((err) => console.error("Error deleting blog:", err));
    };

    // ✅ EDIT BLOG
    const handleEdit = (id) => {
        navigate(`/edit/${id}`);
    };

    return (
        <div className="blog-list">
            <h2>My Published Blogs</h2>

            {blogs.length === 0 ? (
                <p>No blogs published yet</p>
            ) : (
                blogs.map((blog) => {
                    const isExpanded = expandedId === blog.id;

                    return (
                        <div key={blog.id} className="blog-card">
                            <img src={blog.img} alt={blog.title} />

                            <div className="blog-card-content">
                                <h3>{blog.title}</h3>

                                <p>
                                    {isExpanded
                                        ? blog.content
                                        : blog.content.slice(0, 120) + "..."}
                                </p>
                                <div className="blog-actions">
                                    <button onClick={() => toggleReadMore(blog.id)}>
                                        {isExpanded ? "Show Less" : "Read More"}
                                    </button>

                                    <button
                                        className="edit-btn"
                                        onClick={() => navigate("/blog-editor", { state: blog })}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(blog.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })
            )}
        </div>
    );
}
