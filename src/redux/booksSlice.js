// src/redux/booksSlice.js
// This slice holds the entire book list in Redux so that any page
// (Browse Books, Add Book, Book Details) can read or update it.

import { createSlice } from "@reduxjs/toolkit";
import initialBooks from "../data/books";

const booksSlice = createSlice({
  name: "books",
  initialState: {
    // Start the store with the dummy data from src/data/books.js
    list: initialBooks,
  },
  reducers: {
    // Adds a new book to the FRONT of the list so it shows up first
    // on the Browse Books page, as required by the assignment.
    addBook: (state, action) => {
      state.list.unshift(action.payload);
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;
