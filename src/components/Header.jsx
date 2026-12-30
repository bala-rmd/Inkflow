import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Header.css";

export default function Header() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        setUser(currentUser);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("currentUser");
        setUser(null);
        navigate("/");
    };

    return (
        <nav className="nav">
            <div className="logo">
                <img src="/logo.png" alt="InkFlow Logo" />
                <h4 className="nav-brand">INKFLOW</h4>  
            </div>
            <div className="nav-links-container">
                <Link to="/" className="nav-link">
                    <i className="fa-solid fa-house"></i> Home
                </Link>
                {user ? (
                    <>
                        <Link to="/dashboard" className="nav-link">
                            <i className="fa-solid fa-chart-line"></i> Dashboard
                        </Link>
                        <button onClick={handleLogout} className="logout-btn">
                            <i className="fa-solid fa-right-from-bracket"></i> Logout
                        </button>
                    </>
                ) : (
                    <Link to="/login" className="login-nav-btn">
                        <i className="fa-solid fa-right-to-bracket"></i> Login
                    </Link>
                )}
            </div>
        </nav>
    );
}
