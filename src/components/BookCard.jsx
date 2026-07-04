// src/components/BookCard.jsx
// Reusable card used to display a single book's summary.
// Used on both the Home page (popular books) and Browse Books page.

import { Link } from "react-router-dom";
import "./BookCard.css";

function BookCard({ book }) {
  return (
    <div className="book-card">
      <img src={book.cover} alt={`Cover of ${book.title}`} className="book-cover" />

      <div className="book-card-body">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <p className="book-category-tag">{book.category}</p>
        <p className="book-rating">⭐ {book.rating}</p>

        <Link to={`/book/${book.id}`} className="view-details-link">
          View Details →
        </Link>
      </div>
    </div>
  );
}

export default BookCard;
