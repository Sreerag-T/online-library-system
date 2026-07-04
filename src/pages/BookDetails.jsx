// src/pages/BookDetails.jsx
// Dynamic route (/book/:id) showing full details of a single book.

import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./BookDetails.css";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const books = useSelector((state) => state.books.list);

  // Book ids are numbers in our dummy data, but useParams() always
  // gives strings, so we compare loosely with ==. New books added via
  // the form use Date.now() as an id, which is also a number.
  const book = books.find((b) => String(b.id) === id);

  if (!book) {
    return (
      <div className="container book-details-page">
        <h1>Book not found</h1>
        <p>We couldn't find a book with id "{id}".</p>
        <button className="back-btn" onClick={() => navigate("/books")}>
          ← Back to Browse
        </button>
      </div>
    );
  }

  return (
    <div className="container book-details-page">
      <div className="details-card">
        <img
          src={book.cover}
          alt={`Cover of ${book.title}`}
          className="details-cover"
        />

        <div className="details-info">
          <p className="details-category">{book.category}</p>
          <h1>{book.title}</h1>
          <h3 className="details-author">by {book.author}</h3>
          <p className="details-rating">⭐ {book.rating} / 5</p>
          <p className="details-description">{book.description}</p>

          <Link to="/books" className="back-btn">
            ← Back to Browse
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
