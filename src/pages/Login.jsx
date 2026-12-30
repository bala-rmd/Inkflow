import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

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

  const inputClass =
    "w-full border border-newsprint/30 bg-white/60 px-3.5 py-2.5 font-serif text-sm text-newsprint placeholder:italic placeholder:text-newsprint-muted/70 transition focus:border-newsprint focus:bg-white focus:outline-none";

  const labelClass =
    "mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-newsprint-muted";

  return (
    <section className="flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-12 sm:px-6">
      <main className="w-full max-w-md border border-newsprint/30 bg-white/55 p-7 shadow-none sm:p-9">
        <div className="border-b-2 border-newsprint pb-5 text-center">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-crimson">
            Pressroom Access
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-newsprint sm:text-4xl">
            {isLogin ? "Welcome back" : "Create account"}
          </h1>
          <p className="mt-1.5 font-serif text-sm italic text-newsprint-muted">
            {isLogin
              ? "Sign in to enter your editorial desk."
              : "Start your writing journey today."}
          </p>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {!isLogin && (
            <div>
              <label htmlFor="fullName" className={labelClass}>
                Full Name
              </label>
              <input
                id="fullName"
                required
                type="text"
                name="fullName"
                className={inputClass}
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className={labelClass}>
              Email address
            </label>
            <input
              id="email"
              required
              type="email"
              name="email"
              className={inputClass}
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="password" className={labelClass}>
              Password
            </label>
            <input
              id="password"
              required
              type="password"
              name="password"
              className={inputClass}
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {isLogin && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
              <label className="inline-flex cursor-pointer items-center gap-2 font-sans text-newsprint-muted">
                <input
                  type="checkbox"
                  className="accent-newsprint"
                />
                <span>Remember for 30 days</span>
              </label>
              <Link
                to="/forgot-password"
                className="font-serif italic text-crimson hover:underline underline-offset-4"
              >
                Forgot password
              </Link>
            </div>
          )}

          <button type="submit" className="btn-ink mt-2 w-full gap-2 py-3">
            <i
              className={`fa-solid ${isLogin ? "fa-right-to-bracket" : "fa-user-plus"} text-xs`}
              aria-hidden="true"
            ></i>
            {isLogin ? "Sign in" : "Create account"}
          </button>
        </form>

        <p className="mt-6 border-t border-newsprint/20 pt-4 text-center font-serif text-sm text-newsprint-muted">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="font-semibold italic text-crimson underline-offset-4 hover:underline"
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </p>
      </main>
    </section>
  );
}
