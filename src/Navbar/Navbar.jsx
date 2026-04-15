import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

const navItems = [
  { to: "/", label: "Bosh sahifa", end: true },
  { to: "/about", label: "Men haqimda" },
  { to: "/skills", label: "Texnologiyalar" },
  { to: "/projects", label: "Loyihalar" },
  { to: "/contact", label: "Aloqa" },
  { to: "https://ozodbekblog.vercel.app/", label: "Blog" },
];

const getInitialTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem("ozodcode-theme");
  if (storedTheme) {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("ozodcode-theme", theme);
  }, [theme]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="container">
        <div className="site-header__inner">
          <NavLink className="site-brand" to="/">
            Ozod<span className="site-brand__accent">Code</span>
          </NavLink>

          <nav className={`site-nav${menuOpen ? " is-open" : ""}`}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                className={({ isActive }) =>
                  `site-nav__link${isActive ? " is-active" : ""}`
                }
                end={item.end}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <button
              type="button"
              className="site-header__icon"
              aria-label="Toggle color theme"
              onClick={() =>
                setTheme((currentTheme) =>
                  currentTheme === "light" ? "dark" : "light",
                )
              }
            >
              <i
                className={`fa-solid ${
                  theme === "light" ? "fa-moon" : "fa-sun"
                }`}
              />
            </button>

            <button
              type="button"
              className="site-header__icon site-header__menu"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
            >
              <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
