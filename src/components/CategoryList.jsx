// src/components/CategoryList.jsx
// Shows the list of book categories as clickable "pills".
// Clicking a category takes the user to /books/:category which is
// picked up by the Browse Books page for filtering.

import { Link } from "react-router-dom";
import "./CategoryList.css";

function CategoryList({ categories }) {
  return (
    <div className="category-list">
      {categories.map((category) => (
        <Link
          key={category}
          to={`/books/${category}`}
          className="category-pill"
        >
          {category}
        </Link>
      ))}
    </div>
  );
}

export default CategoryList;
