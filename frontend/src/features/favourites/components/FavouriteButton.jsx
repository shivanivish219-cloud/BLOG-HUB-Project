import { useEffect, useState } from "react";
import {
  addFavourite,
  removeFavourite,
  getMyFavourites,
} from "../../../shared/utils/api";

export default function FavouriteButton({ postId }) {
  const [isFavourite, setIsFavourite] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkFavourite = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const data = await getMyFavourites(token);

        const exists = data.favourites?.some(
          (item) => item.post?._id === postId || item.post === postId,
        );

        setIsFavourite(exists);
      } catch (error) {
        console.error("Failed to check favourite:", error);
      }
    };

    checkFavourite();
  }, [postId]);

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
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleFavourite}
      disabled={loading}
      className="post-action-icon favourite-icon"
      title={isFavourite ? "Remove from favourites" : "Add to favourites"}
    >
      {isFavourite ? "❤️" : "🤍"}
    </button>
  );
}
