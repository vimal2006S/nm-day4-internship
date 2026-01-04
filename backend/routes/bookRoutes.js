import express from "express";
import Book from "../models/Book.js";

const router = express.Router();

/* ---------- CREATE (Insert 7 books) ---------- */
router.post("/seed", async (req, res) => {
  const books = [
    { title: "Clean Code", author: "Robert Martin", category: "Programming", publishedYear: 2008, availableCopies: 5 },
    { title: "Atomic Habits", author: "James Clear", category: "Self Help", publishedYear: 2018, availableCopies: 10 },
    { title: "Deep Learning", author: "Ian Goodfellow", category: "AI", publishedYear: 2016, availableCopies: 3 },
    { title: "You Can Win", author: "Shiv Khera", category: "Motivation", publishedYear: 2015, availableCopies: 4 },
    { title: "React Explained", author: "Zac Gordon", category: "Programming", publishedYear: 2019, availableCopies: 6 },
    { title: "Python Crash Course", author: "Eric Matthes", category: "Programming", publishedYear: 2020, availableCopies: 8 },
    { title: "Mindset", author: "Carol Dweck", category: "Psychology", publishedYear: 2016, availableCopies: 2 }
  ];

  await Book.insertMany(books);
  res.json({ message: "Books inserted successfully" });
});

/* ---------- READ ---------- */

// All books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Books by category
router.get("/category/:category", async (req, res) => {
  const books = await Book.find({ category: req.params.category });
  if (!books.length) return res.status(404).json({ error: "Book not found" });
  res.json(books);
});

// Books after year 2015
router.get("/after/:year", async (req, res) => {
  const books = await Book.find({ publishedYear: { $gt: req.params.year } });
  res.json(books);
});

/* ---------- UPDATE ---------- */

// Increase / Decrease copies
router.put("/copies/:id", async (req, res) => {
  const { change } = req.body;
  const book = await Book.findById(req.params.id);

  if (!book) return res.status(404).json({ error: "Book not found" });

  if (book.availableCopies + change < 0)
    return res.status(400).json({ error: "Negative stock not allowed" });

  book.availableCopies += change;
  await book.save();
  res.json(book);
});

// Change category
router.put("/category/:id", async (req, res) => {
  const { category } = req.body;
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { category },
    { new: true }
  );

  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

/* ---------- DELETE ---------- */

// Remove book if copies = 0
router.delete("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) return res.status(404).json({ error: "Book not found" });

  if (book.availableCopies !== 0)
    return res.status(400).json({ error: "Cannot delete book with available copies" });

  await book.deleteOne();
  res.json({ message: "Book deleted successfully" });
});

export default router;
