import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const accessToken = localStorage.getItem("access_token");

  const isLoginPage = location.pathname === "/login";
  const isSignupPage = location.pathname === "/signup";

  useEffect(() => {
    document.body.classList.remove("light", "dark-mode");
    document.body.classList.add(theme === "dark" ? "dark-mode" : "light");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const handleLogout = () => {
    const btn = document.getElementById("logout-btn");
    btn.classList.add("logout-anim");

    setTimeout(() => {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      navigate("/login");
    }, 600);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/" className="no-underline">EdTech</Link>
      </div>

      <div className="navbar-right">
        {/* Theme Toggle always visible */}
        <button className="dark-toggle-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {/* ---------- LOGIN PAGE RULE ---------- */}
        {isLoginPage && (
          <>
            <Link to="/signup" className="signup-btn no-underline">
              Sign Up
            </Link>
          </>
        )}

        {/* ---------- SIGNUP PAGE RULE ---------- */}
        {isSignupPage && (
          <>
            <Link to="/login" className="login-btn no-underline">
              Login
            </Link>
          </>
        )}

        {/* ---------- NORMAL PAGES ---------- */}
        {!isLoginPage && !isSignupPage && (
          <>
            {!accessToken ? (
              <>
                <Link to="/login" className="login-btn no-underline">
                  Login
                </Link>
                <Link to="/signup" className="signup-btn no-underline">
                  Sign Up
                </Link>
              </>
            ) : (
              <button
                id="logout-btn"
                className="logout-btn animated-logout no-underline"
                onClick={handleLogout}
              >
                Logout
              </button>
            )}
          </>
        )}
      </div>
    </nav>
  );
}
