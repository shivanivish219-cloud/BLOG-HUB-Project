import { useState } from "react";
import { addFavourite, removeFavourite } from "../../../shared/utils/api";

export default function FavouriteButton({ postId }) {
  const [isFavourite, setIsFavourite] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFavourite = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to add favourites.");
      return;
    }

    try {
      setLoading(true);

      if (isFavourite) {
        await removeFavourite(postId, token);
        setIsFavourite(false);
      } else {
        await addFavourite(postId, token);
        setIsFavourite(true);
      }
    } catch (error) {
      console.error("Favourite error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleFavourite}
      disabled={loading}
      className={`post-action-icon favourite-icon ${
        isFavourite ? "active" : ""
      }`}
      title={isFavourite ? "Remove from favourites" : "Add to favourites"}
      aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
    >
      {isFavourite ? "❤️" : "🤍"}
    </button>
  );
}
