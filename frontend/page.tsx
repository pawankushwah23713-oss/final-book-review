"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [books, setBooks] = useState([]);
  

  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">📚 Book Reviews</h1>
      <div className="grid grid-cols-3 gap-4">
        {books.map((book:any) => (
          <div key={book._id} className="border p-4 rounded">
            <h2 className="font-semibold">{book.title}</h2>
            <p>by {book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}