"use client"
import Link from "next/link";


import { useTheme } from "../context/ThemeContext";
import React from 'react'
import axios from "axios";
import { useEffect, useState } from "react";
const page = () => {
   const [books, setBooks] = useState([]);

  const { isDark, toggleTheme } = useTheme();
  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data));
  }, []);

  return (
<>
    {
      isDark ?
    books.map((book: any) => (
  <Link key={book._id} href={`/books/${book._id}`}>
    <div className="border p-4 rounded-lg shadow hover:shadow-xl transition">
      <h2 className="font-semibold">{book.title}</h2>
      <p className="text-gray-600">by {book.author}</p>
    </div>
  </Link>

))
:<p>Please login</p>
}

    </>
  )
}

export default page
