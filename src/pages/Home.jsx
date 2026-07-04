// src/pages/Home.jsx
// Landing page of the app: welcome message, category list,
// and a grid of popular books.

import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";
import CategoryList from "../components/CategoryList";
import { categories } from "../data/books";
import "./Home.css";

function Home() {
  // Read the books from Redux instead of the static file directly,
  // so that a newly added book can also show up as "popular" if flagged.
  const books = useSelector((state) => state.books.list);

  const popularBooks = books.filter((book) => book.popular);

  return (
    <div className="home-page container">
      <section className="welcome-section">
        <h1>Welcome to BookNest</h1>
        <p>
          Your cozy corner of the internet for discovering new books,
          exploring genres, and keeping track of what to read next.
        </p>
      </section>

      <section>
        <h2>Browse by Category</h2>
        <CategoryList categories={categories} />
      </section>

      <section>
        <h2>Popular Books</h2>
        <div className="book-grid">
          {popularBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
