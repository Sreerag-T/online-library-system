// src/pages/BrowseBooks.jsx
// Shows the full book collection. If the URL has a :category param
// (e.g. /books/Fiction) the list is filtered to that category.
// Also includes a search bar that filters by title or author.

import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";
import { categories } from "../data/books";
import "./BrowseBooks.css";

function BrowseBooks() {
  const { category } = useParams();
  const navigate = useNavigate();
  const books = useSelector((state) => state.books.list);
  const [searchTerm, setSearchTerm] = useState("");

  // Step 1: filter by category (if one was given in the URL)
  const categoryFiltered = category
    ? books.filter((book) => book.category === category)
    : books;

  // Step 2: filter further by the search box (title or author)
  const term = searchTerm.trim().toLowerCase();
  const visibleBooks = term
    ? categoryFiltered.filter(
        (book) =>
          book.title.toLowerCase().includes(term) ||
          book.author.toLowerCase().includes(term)
      )
    : categoryFiltered;

  // Handles the category dropdown/buttons so the user can switch
  // categories without going back to the Home page.
  const handleCategoryChange = (newCategory) => {
    if (newCategory === "All") {
      navigate("/books");
    } else {
      navigate(`/books/${newCategory}`);
    }
  };

  return (
    <div className="browse-page container">
      <h1>Browse Books</h1>
      <p className="browse-subtitle">
        {category ? `Showing books in: ${category}` : "Showing all books"}
      </p>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <div className="category-filter-row">
        <button
          className={!category ? "filter-btn active" : "filter-btn"}
          onClick={() => handleCategoryChange("All")}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={category === cat ? "filter-btn active" : "filter-btn"}
            onClick={() => handleCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {visibleBooks.length === 0 ? (
        <p className="no-results">
          No books match your search. Try a different title, author, or category.
        </p>
      ) : (
        <div className="book-grid">
          {visibleBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}

      <Link to="/add-book" className="add-book-cta">
        + Add a new book
      </Link>
    </div>
  );
}

export default BrowseBooks;
