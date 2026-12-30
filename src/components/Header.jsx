import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    setUser(currentUser);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/");
  };

  const navLinkClass = (path) =>
    `inline-flex items-center gap-1.5 border-b-2 pb-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
      location.pathname === path
        ? "border-crimson text-crimson"
        : "border-transparent text-newsprint-muted hover:text-newsprint"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b-2 border-newsprint bg-paper/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-10">
        <Link to="/" className="group flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div className="h-8 w-8 shrink-0 overflow-hidden border border-newsprint/40 bg-white p-0.5 sm:h-9 sm:w-9">
            <img
              src="/logo.png"
              alt="InkFlow Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-tight text-newsprint transition-colors group-hover:text-crimson sm:text-xl">
              InkFlow
            </span>
            <span className="hidden font-sans text-[9px] font-semibold uppercase tracking-[0.24em] text-newsprint-muted sm:block">
              Chronicle Press
            </span>
          </div>
        </Link>

        <div className="flex items-center justify-end gap-3.5 sm:gap-6">
          <Link to="/" className={`${navLinkClass("/")} whitespace-nowrap`} aria-label="Home">
            <i className="fa-solid fa-house text-[12px] sm:text-[10px]" aria-hidden="true"></i>
            <span className="hidden sm:inline">Home</span>
          </Link>

          <Link to="/blog" className={`${navLinkClass("/blog")} whitespace-nowrap`}>
            <i className="fa-regular fa-newspaper text-[12px] sm:text-[11px]" aria-hidden="true"></i>
            <span>Journal</span>
          </Link>

          {user ? (
            <>
              <Link to="/dashboard" className={`${navLinkClass("/dashboard")} whitespace-nowrap`} aria-label="Dashboard">
                <i className="fa-solid fa-chart-line text-[12px] sm:text-[10px]" aria-hidden="true"></i>
                <span className="hidden sm:inline">Desk</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Logout"
                className="inline-flex items-center gap-1.5 whitespace-nowrap border border-newsprint bg-newsprint px-2.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-paper transition hover:border-crimson hover:bg-crimson sm:px-3 sm:text-[11px] sm:tracking-[0.16em]"
              >
                <i className="fa-solid fa-right-from-bracket text-[11px] sm:text-[10px]" aria-hidden="true"></i>
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 whitespace-nowrap border border-newsprint bg-newsprint px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-paper transition hover:border-crimson hover:bg-crimson sm:px-3.5 sm:text-[11px] sm:tracking-[0.16em]"
            >
              <i className="fa-solid fa-right-to-bracket text-[10px]" aria-hidden="true"></i>
              <span>Login</span>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
