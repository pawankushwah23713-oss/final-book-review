const express = require("express");
const Review = require("../models/Review");
const Book = require("../models/Book");
const router = express.Router();

// ✅ Add a review to a book
router.post("/:bookId/reviews", async (req, res) => {
  try {
    const { user, rating, comment } = req.body;
    const { bookId } = req.params;

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const review = await Review.create({
      user,
      rating,
      comment,
      book: bookId,
    });

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: "Error adding review", error: err.message });
  }
});

// ✅ Get all reviews for a book
router.get("/:bookId/reviews", async (req, res) => {
  try {
    const reviews = await Review.find({ book: req.params.bookId })
      .sort({ createdAt: -1 })
      .populate("book", "title author"); // include book info
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Error fetching reviews", error: err.message });
  }
});

// ✅ Delete a review
router.delete("/:bookId/reviews/:reviewId", async (req, res) => {
  try {
    const review = await Review.findOneAndDelete({
      _id: req.params.reviewId,
      book: req.params.bookId,
    });

    if (!review) return res.status(404).json({ message: "Review not found" });

    res.json({ message: "Review deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting review", error: err.message });
  }
});

module.exports = router;
