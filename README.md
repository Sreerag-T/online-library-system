# BookNest — Online Library System

A small React app built with Vite for a college assignment. It lets you
browse a dummy collection of books, filter them by category, search by
title/author, view details for a single book, and add new books to the
library using a form backed by Redux.

## Features

- **Home page** — welcome message, list of categories, and a grid of
  popular books.
- **Browse Books page** — filter books by category using dynamic routes
  (`/books/:category`), plus a search bar to filter by title or author.
- **Book Details page** — dynamic route (`/book/:id`) showing the full
  description, author, and rating for a book, with a "Back to Browse" link.
- **Add Book page** — a validated form that adds a new book to the Redux
  store and redirects to Browse Books, with the new book shown first.
- **404 page** — shown for any unknown route, displays the invalid URL,
  does not show the navbar, and links back home.

## Tech Stack

- React (Vite)
- React Router DOM (routing)
- Redux Toolkit + React-Redux (state management for the book list)
- Plain CSS (no UI framework)

## Project Structure

```
src/
  components/     -> Header, BookCard, CategoryList, SearchBar
  pages/           -> Home, BrowseBooks, BookDetails, AddBook, NotFound
  redux/           -> store.js, booksSlice.js
  data/            -> books.js (dummy book data + category list)
  App.jsx          -> route definitions
  main.jsx         -> app entry point (Redux Provider + Router)
```

## How to Run the Application

1. Make sure you have **Node.js** (v18 or newer recommended) installed.
2. Extract/clone this project and open a terminal inside the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the URL shown in the terminal (usually `http://localhost:5173`)
   in your browser.

### Building for production

```bash
npm run build
npm run preview
```

`npm run build` outputs a production-ready build into the `dist/` folder.
`npm run preview` serves that build locally so you can check it before
deploying.

## Notes

- Book data (`src/data/books.js`) is dummy/sample data used only for this
  assignment; there is no backend or database.
- New books added through the "Add Book" form are only kept in memory
  (Redux state) for the current browser session — refreshing the page
  will reset the list back to the original dummy data.


### Github : 

https://github.com/Sreerag-T/online-library-system
