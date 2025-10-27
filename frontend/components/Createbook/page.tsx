"use client";
import { useTheme } from "@/app/context/ThemeContext";
import { useState } from "react";
import axios from "axios";
import "./globals.css";

export default function BookForm() {
   const { isDark, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    image: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/books", formData);
      alert("✅ Book added successfully!");
      console.log(res.data);
      setFormData({ title: "", author: "", description: "", image: "" });
    } catch (err) {
      console.error(err);
      alert("❌ Failed to add book");
    }
  };

  return (
    <>
    { isDark ?
    <div className ="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-10 space-y-6 border border-gray-100"
      >
        <h2 className="text-4xl font-extrabold text-center text-gray-800 drop-shadow-md">
          📚 Add a New Book
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 transition"
          />

          <input
            type="text"
            name="author"
            placeholder="Author"
            value={formData.author}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-300 transition"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={4}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-pink-300 transition"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-200 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white py-3 rounded-xl font-bold text-lg shadow-lg hover:opacity-90 hover:shadow-xl transition"
        >
          ➕ Add Book
        </button>
      </form>
    </div> :
    <h1>Please login</h1>
}
    </>
  );
}
