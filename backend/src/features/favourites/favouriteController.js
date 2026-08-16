import Favourite from "./favouriteModel.js";
import Post from "../posts/postModel.js";

// Add Favourite
export const addFavourite = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user._id;

    // Check if post exists
    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    // Check duplicate favourite
    const existingFavourite = await Favourite.findOne({
      user: userId,
      post: postId,
    });

    if (existingFavourite) {
      return res.status(409).json({
        success: false,
        message: "Post is already in favourites",
      });
    }

    // Create favourite
    const favourite = await Favourite.create({
      user: userId,
      post: postId,
    });

    return res.status(201).json({
      success: true,
      message: "Post added to favourites",
      favourite,
    });
  } catch (error) {
    console.error("Add favourite error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add favourite",
    });
  }
};

// Remove Favourite
export const removeFavourite = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user._id;

    const favourite = await Favourite.findOneAndDelete({
      user: userId,
      post: postId,
    });

    if (!favourite) {
      return res.status(404).json({
        success: false,
        message: "Favourite not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Post removed from favourites",
    });
  } catch (error) {
    console.error("Remove favourite error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove favourite",
    });
  }
};

// Get My Favourites
export const getMyFavourites = async (req, res) => {
  try {
    const userId = req.user._id;

    const favourites = await Favourite.find({
      user: userId,
    })
      .populate("post")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: favourites.length,
      favourites,
    });
  } catch (error) {
    console.error("Get favourites error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch favourites",
    });
  }
};
