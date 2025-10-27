"use client";

import ReviewCard from "./ReviewCard";

type Review = {
  user: { name: string };
  rating: number;
  comment: string;
  createdAt: string;
};

type ReviewListProps = {
  reviews: Review[];
};

export default function ReviewList({ reviews }: ReviewListProps) {
  if (!reviews || reviews.length === 0) {
    return (
      <p className="text-center text-gray-500 italic">
        No reviews yet. Be the first to write one! ✍️
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-8">
      {reviews.map((review, index) => (
        <ReviewCard
          key={index}
          user={review.user}
          rating={review.rating}
          comment={review.comment}
          createdAt={review.createdAt}
        />
      ))}
    </div>
  );
}