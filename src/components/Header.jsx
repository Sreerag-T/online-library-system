// src/components/Header.jsx
// Simple navigation bar shown on every page except the 404 page.
// Uses NavLink so the active page link can be highlighted.

import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink to="/" className="brand">
          📚 BookNest
        </NavLink>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Home
          </NavLink>
          <NavLink
            to="/books"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Browse Books
          </NavLink>
          <NavLink
            to="/add-book"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Add Book
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
