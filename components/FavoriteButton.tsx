
"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [favorite, setFavorite] = useState(false);

  const handleFavorite = () => {
    setFavorite(!favorite);
  };

  return (
    <button
      type="button"
      aria-label="Toggle favorite"
      aria-pressed={favorite}
      onClick={handleFavorite}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-red-500 shadow-md transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-red-300"
    >
      {favorite ? "❤️" : "🤍"}
    </button>
  );
}
