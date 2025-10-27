"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import ReviewForm from "./ReviewForm";
import ReviewCard from "./ReviewCard";
type ReviewProps = {
  user: { name: string };
  rating: number;
  comment: string;
  createdAt: string;
};

export default function AuthorPage({ params }: { params: { id: string } }) {
  const [reviews, setReviews] = useState<any[]>([]);

  const fetchReviews = async () => {
    const res = await axios.get(`http://localhost:5000/api/reviews/${params.id}`);
    setReviews(res.data);
  };

  useEffect(() => {
    fetchReviews();
  }, [params.id]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Reviews</h1>

      {/* Add Review Form */}
      <ReviewForm authorId={params.id} onReviewAdded={fetchReviews} />

      {/* Show Review Cards */}
      <div className="grid grid-cols-1 gap-4 mt-8">
        {reviews.length > 0 ? (
          reviews.map((review, i) => (
            <ReviewCard
              key={i}
              user={{ name: review.user }}
              rating={review.rating}
              comment={review.comment}
              createdAt={review.createdAt}
            />
          ))
        ) : (
          <p className="text-gray-500">No reviews yet. Be the first one!</p>
        )}
      </div>
    </div>
  );
}