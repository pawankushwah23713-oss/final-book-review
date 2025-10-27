"use client";
import { useEffect, useState } from "react";
import axios from "axios";

type Review = {
  _id?: string;
  user: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export default function BookDetailsPage({ params }: { params: { id: string } }) {
  const [book, setBook] = useState<any>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState({ user: "", rating: 5, comment: "" });

  // ✅ Fetch book
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/books/${params.id}`)
      .then((res) => setBook(res.data))
      .catch((err) => console.error(err));
  }, [params.id]);

  // ✅ Fetch reviews for this book
  const fetchReviews = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/reviews/${params.id}/reviews`
      );
      setReviews(res.data);
    } catch (err) {
      console.error("❌ Error fetching reviews", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [params.id]);

  // ✅ Handle form input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Add review
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:5000/api/reviews/${params.id}/reviews`, form);
      setForm({ user: "", rating: 5, comment: "" });
      fetchReviews();
    } catch (err) {
      console.error("❌ Error adding review", err);
    }
  };

  // ✅ Delete review
  const handleDelete = async (reviewId: string) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/reviews/${params.id}/reviews/${reviewId}`
      );
      fetchReviews();
    } catch (err) {
      console.error("❌ Error deleting review", err);
    }
  };

  if (!book)
    return <p className="text-center mt-10 text-gray-500">Loading book details...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        {/* Book Info */}
        <div className="flex flex-col md:flex-row gap-6">
          {book.image && (
            <img
              src={book.image}
              alt={book.title}
              className="w-48 h-64 object-cover rounded-lg shadow-md"
            />
          )}
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{book.title}</h1>
            <h2 className="text-lg text-gray-600 mb-4">by {book.author}</h2>
            <p className="text-gray-700">{book.description}</p>
          </div>
        </div>

        {/* Add Review */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">✍️ Add Review</h2>
          <form
            onSubmit={handleSubmit}
            className="bg-gray-50 p-4 rounded-lg shadow-inner space-y-3"
          >
            <input
              type="text"
              name="user"
              value={form.user}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full border p-2 rounded"
              required
            />
            <input
              type="number"
              name="rating"
              value={form.rating}
              onChange={handleChange}
              min="1"
              max="5"
              className="w-full border p-2 rounded"
              required
            />
            <textarea
              name="comment"
              value={form.comment}
              onChange={handleChange}
              placeholder="Write your review..."
              className="w-full border p-2 rounded"
              required
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Reviews */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4">💬 Reviews</h2>
          {reviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="bg-white shadow-md rounded-lg p-4 border"
                >
                  <div className="flex justify-between">
                    <h3 className="font-bold">{review.user}</h3>
                    <span className="text-yellow-500">⭐ {review.rating}/5</span>
                  </div>
                  <p className="text-gray-700 mt-2">{review.comment}</p>
                  <small className="text-gray-400">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </small>
                  <button
                    onClick={() => handleDelete(review._id!)}
                    className="text-red-500 text-sm mt-2 hover:underline"
                  >
                    🗑 Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>

    
  );
}
