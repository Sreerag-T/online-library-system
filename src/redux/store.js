// src/redux/store.js
// Central Redux store for the app. Currently just holds the books slice,
// but more slices can be added here later if needed.

import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "./booksSlice";

export const store = configureStore({
  reducer: {
    books: booksReducer,
  },
});
