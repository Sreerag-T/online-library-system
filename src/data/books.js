// src/data/books.js
// Dummy data for the book collection.
// In a real app this would come from an API, but for this assignment
// we just keep everything in a plain JS array.

const books = [
  {
    id: 1,
    title: "The Silent Forest",
    author: "Elena Marsh",
    category: "Fiction",
    description:
      "A quiet town is turned upside down when a stranger arrives with secrets that connect to the forest surrounding it. A slow-burn mystery about memory and belonging.",
    rating: 4.5,
    popular: true,
    cover: "https://placehold.co/300x420/6d4c41/ffffff?text=The+Silent+Forest",
  },
  {
    id: 2,
    title: "Atoms and Ashes",
    author: "Rahul Verma",
    category: "Non-Fiction",
    description:
      "A deep dive into the history of nuclear energy, tracing its promise and its dangers through the scientists and disasters that shaped it.",
    rating: 4.2,
    popular: true,
    cover: "https://placehold.co/300x420/455a64/ffffff?text=Atoms+and+Ashes",
  },
  {
    id: 3,
    title: "Beyond the Red Horizon",
    author: "Priya Nair",
    category: "Sci-Fi",
    description:
      "The first human colony on Mars begins to unravel when the colonists start losing their memories, one by one, in the same order they arrived.",
    rating: 4.8,
    popular: true,
    cover: "https://placehold.co/300x420/1a237e/ffffff?text=Beyond+the+Red+Horizon",
  },
  {
    id: 4,
    title: "The Last Ledger",
    author: "Thomas Cole",
    category: "Mystery",
    description:
      "An accountant discovers a decades-old fraud hidden inside a company's books, and soon realizes the people behind it will do anything to keep it buried.",
    rating: 4.0,
    popular: false,
    cover: "https://placehold.co/300x420/37474f/ffffff?text=The+Last+Ledger",
  },
  {
    id: 5,
    title: "Roots of Tomorrow",
    author: "Sreerag T",
    category: "Non-Fiction",
    description:
      "A practical look at sustainable farming practices in South India, and how small farmers are adapting to a changing climate.",
    rating: 4.3,
    popular: true,
    cover: "https://placehold.co/300x420/33691e/ffffff?text=Roots+of+Tomorrow",
  },
  {
    id: 6,
    title: "Whisper of the Tides",
    author: "Anjali Menon",
    category: "Fiction",
    description:
      "Two sisters separated by the sea find their way back to each other through a series of letters written over twenty years.",
    rating: 4.6,
    popular: false,
    cover: "https://placehold.co/300x420/006064/ffffff?text=Whisper+of+the+Tides",
  },
  {
    id: 7,
    title: "Neon Dominion",
    author: "Kevin Osei",
    category: "Sci-Fi",
    description:
      "In a city ruled by competing AI corporations, a rogue technician discovers a way to give ordinary people control over their own data again.",
    rating: 4.4,
    popular: true,
    cover: "https://placehold.co/300x420/4a148c/ffffff?text=Neon+Dominion",
  },
  {
    id: 8,
    title: "The Quiet Ledgerman",
    author: "Meera Iyer",
    category: "Mystery",
    description:
      "A small-town librarian starts noticing that certain books keep disappearing from the shelves, only to resurface with strange notes written inside them.",
    rating: 3.9,
    popular: false,
    cover: "https://placehold.co/300x420/263238/ffffff?text=The+Quiet+Ledgerman",
  },
  {
    id: 9,
    title: "Fields of Iron",
    author: "David Okafor",
    category: "Non-Fiction",
    description:
      "A firsthand account of the industrial revolution's effect on rural communities, told through the diaries of three generations of factory workers.",
    rating: 4.1,
    popular: false,
    cover: "https://placehold.co/300x420/5d4037/ffffff?text=Fields+of+Iron",
  },
];

// List of categories shown on the Home page.
// Kept separate from the books array so we can control the display order.
export const categories = ["Fiction", "Non-Fiction", "Sci-Fi", "Mystery"];

export default books;
