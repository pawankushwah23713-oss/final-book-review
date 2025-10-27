type ReviewProps = {
  user: { name: string };
  rating: number;
  comment: string;
  createdAt: string;
};

export default function ReviewCard({ user, rating, comment, createdAt }: ReviewProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 p-6 border border-gray-100">
      {/* User + Rating */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{user?.name || "Anonymous"}</h3>
        <div className="flex items-center">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>
              ⭐
            </span>
          ))}
          <span className="ml-2 text-sm font-medium text-gray-600">{rating}/5</span>
        </div>
      </div>

      {/* Comment */}
      <p className="text-gray-700 mb-4 leading-relaxed">{comment}</p>

      {/* Date */}
      <div className="text-right">
        <span className="text-sm text-gray-400">
          {new Date(createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}