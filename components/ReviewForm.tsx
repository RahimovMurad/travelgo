
"use client";

import { useState } from "react";

export default function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (comment.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6"
    >
      <h3 className="text-xl font-bold text-slate-900">
        Write a review
      </h3>

      <p className="mt-1 text-sm text-slate-600">
        Share your experience with this destination.
      </p>

      
      <div className="mt-4 flex items-center gap-2" aria-label="Choose rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            className={`text-2xl transition hover:scale-110 ${
              star <= rating ? "text-amber-400" : "text-slate-300"
            }`}
            aria-label={`${star} stars`}
            aria-pressed={star === rating}
          >
            
          </button>
        ))}
      </div>

      {/* Comment */}
      <textarea
        value={comment}
        onChange={(event) => {
          setComment(event.target.value);
          setSubmitted(false);
        }}
        rows={4}
        placeholder="Share your experience..."
        required
        className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
      />

      
      <button
        type="submit"
        className="mt-4 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-300"
      >
        Submit review
      </button>

      
      {submitted && (
        <p className="mt-3 text-sm font-semibold text-emerald-600">
          Thank you! Your review has been added for this session.
        </p>
      )}
    </form>
  );
}
