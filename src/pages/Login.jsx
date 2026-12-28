import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
      // Login Logic
      const user = users.find(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        alert(`Welcome back, ${user.fullName}!`);
        navigate("/dashboard");
      } else {
        alert("Invalid email or password.");
      }
    } else {
      // Signup Logic
      if (!formData.fullName || !formData.email || !formData.password) {
        alert("Please fill in all fields.");
        return;
      }

      const userExists = users.some((user) => user.email === formData.email);
      if (userExists) {
        alert("User already exists with this email.");
        return;
      }

      const newUser = {
        id: Date.now(),
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      alert("Signup successful! Please login.");
      setIsLogin(true);
    }
  };

  return (
    <div className="auth-container">
      <main className="auth-card">
        <h1>{isLogin ? "Welcome back" : "Create account"}</h1>
        <p className="subtitle">
          {isLogin ? "Please enter your details" : "Start your writing journey today"}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                required
                type="text"
                name="fullName"
                className="auth-input"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              required
              type="email"
              name="email"
              className="auth-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              required
              type="password"
              name="password"
              className="auth-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {isLogin && (
            <div className="auth-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember for 30 days</span>
              </label>
              <Link to="/forgot-password" placeholder="Forgot password link" className="forgot-password">Forgot password</Link>
            </div>
          )}

          <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <i className={`fa-solid ${isLogin ? "fa-right-to-bracket" : "fa-user-plus"}`}></i>
            {isLogin ? "Sign in" : "Create account"}
          </button>
        </form>

        <p className="auth-footer">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="toggle-auth-btn"
            style={{ background: 'none', border: 'none', padding: 0, font: 'inherit', cursor: 'pointer', color: 'var(--primary-color)', fontWeight: 600, textDecoration: 'underline' }}
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </p>
      </main>
    </div>
  );
}
