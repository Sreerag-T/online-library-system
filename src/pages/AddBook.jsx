// src/pages/AddBook.jsx
// A form for adding a new book. On successful submit, the book is added
// to the Redux store (at the front of the list) and the user is
// redirected to the Browse Books page.

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addBook } from "../redux/booksSlice";
import { categories } from "../data/books";
import "./AddBook.css";

const EMPTY_FORM = {
  title: "",
  author: "",
  category: categories[0],
  description: "",
  rating: "",
};

function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Basic validation: every field is required, and rating must be a
  // number between 0 and 5.
  const validate = () => {
    const newErrors = {};

    if (!form.title.trim()) newErrors.title = "Title is required.";
    if (!form.author.trim()) newErrors.author = "Author is required.";
    if (!form.description.trim())
      newErrors.description = "Description is required.";

    if (!form.rating.trim()) {
      newErrors.rating = "Rating is required.";
    } else {
      const ratingNum = Number(form.rating);
      if (Number.isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5) {
        newErrors.rating = "Rating must be a number between 0 and 5.";
      }
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    // Stop here if there are any validation errors.
    if (Object.keys(validationErrors).length > 0) return;

    const newBook = {
      id: Date.now(), // simple unique id for dummy data purposes
      title: form.title.trim(),
      author: form.author.trim(),
      category: form.category,
      description: form.description.trim(),
      rating: Number(form.rating),
      popular: false,
      cover: `https://placehold.co/300x420/8a5a2c/ffffff?text=${encodeURIComponent(
        form.title.trim()
      )}`,
    };

    dispatch(addBook(newBook));

    // Reset the form and redirect to Browse Books, where the new book
    // will appear first because addBook uses unshift().
    setForm(EMPTY_FORM);
    navigate("/books");
  };

  return (
    <div className="container add-book-page">
      <h1>Add a New Book</h1>
      <p className="add-book-subtitle">
        Fill out the details below to add a book to the library.
      </p>

      <form className="add-book-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            id="author"
            name="author"
            type="text"
            value={form.author}
            onChange={handleChange}
          />
          {errors.author && (
            <span className="field-error">{errors.author}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
          />
          {errors.description && (
            <span className="field-error">{errors.description}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating (0–5)</label>
          <input
            id="rating"
            name="rating"
            type="number"
            step="0.1"
            min="0"
            max="5"
            value={form.rating}
            onChange={handleChange}
          />
          {errors.rating && (
            <span className="field-error">{errors.rating}</span>
          )}
        </div>

        <button type="submit" className="submit-btn" aria-label="Add book to library">
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;
