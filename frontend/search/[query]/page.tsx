"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

type Book = {
  _id: string;
  title: string;
  author: string;
  image?: string;
};

export default function SearchResultsPage({ params }: { params: { query: string } }) {

    
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/books/author/${params}`);
        // ✅ filter client-side by author
        const filtered = res.data.filter((book: Book) =>
          book.author.toLowerCase().includes(params.query.toLowerCase())
        );
        setBooks(filtered);
      } catch (err) {
        console.error("❌ Error fetching books", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [params.query]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        🔍 Search Results for "{params.query}"
      </h1>

      {books.length === 0 ? (
        <p className="text-gray-500">No books found by this author.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <Link key={book._id} href={`/books/${book._id}`}>
              <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition cursor-pointer">
                {book.image && (
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-48 object-cover rounded-md mb-3"
                  />
                )}
                <h2 className="font-bold text-lg">{book.title}</h2>
                <p className="text-gray-600">by {book.author}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}