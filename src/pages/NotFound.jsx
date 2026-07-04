// src/pages/NotFound.jsx
// Catch-all 404 page. Intentionally does NOT render the Header
// (this is handled by App.jsx, which only shows Header on known routes).

import { Link, useLocation } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  const location = useLocation();

  return (
    <div className="not-found-page">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>
        The route <code>{location.pathname}</code> does not exist.
      </p>
      <Link to="/" className="home-link">
        ← Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
