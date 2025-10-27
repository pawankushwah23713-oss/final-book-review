"use client";

import { useState } from "react";
import axios from "axios";


interface ReviewFormProps {
  authorId: string; // or bookId if reviewing books
  onReviewAdded: () => void; // callback to refresh reviews
}

export default function ReviewForm({ authorId, onReviewAdded }: ReviewFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    rating: 5,
    comment: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/reviews", {
        user: formData.name,
        rating: Number(formData.rating),
        comment: formData.comment,
      });
      setFormData({ name: "", rating: 5, comment: "" });
      
      onReviewAdded(); // refresh reviews
    }
    
    
    catch (err) {
      console.error(err);
      alert("❌ Failed to add review");
    }
   
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-2xl p-6 space-y-4 mt-6 border border-gray-100"
    >
      <h3 className="text-2xl font-bold text-gray-800">📝 Add a Review</h3>

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-400"
      />

      <input
        type="number"
        name="rating"
        placeholder="Rating (1-5)"
        value={formData.rating}
        min={1}
        max={5}
        onChange={handleChange}
        required
        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-yellow-400"
      />

      <textarea
        name="comment"
        placeholder="Write your comment..."
        value={formData.comment}
        onChange={handleChange}
        required
        rows={3}
        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-400"
      />

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-lg font-bold hover:opacity-90 transition"
      >
        ➕ Submit
      </button>
    </form>
  );
}