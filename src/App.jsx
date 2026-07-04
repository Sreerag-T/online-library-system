// src/App.jsx
// Sets up all the routes for the app.
// Note: The Header is rendered here for every route EXCEPT the 404 page,
// as required by the assignment ("404 page should not include the Header").

import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import BrowseBooks from "./pages/BrowseBooks";
import BookDetails from "./pages/BookDetails";
import AddBook from "./pages/AddBook";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  const location = useLocation();

  // Very small helper: figure out if the current path matches one of our
  // known routes. If not, we are on the 404 page and should hide the Header.
  const knownRoutes = ["/", "/books", "/add-book"];
  const isKnownRoute =
    knownRoutes.includes(location.pathname) ||
    location.pathname.startsWith("/books/") ||
    location.pathname.startsWith("/book/");

  return (
    <div className="app-container">
      {isKnownRoute && <Header />}

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<BrowseBooks />} />
          <Route path="/books/:category" element={<BrowseBooks />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/add-book" element={<AddBook />} />
          {/* Catch-all route for anything undefined */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
