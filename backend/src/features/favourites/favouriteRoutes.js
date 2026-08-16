import express from "express";

import {
  addFavourite,
  removeFavourite,
  getMyFavourites,
} from "./favouriteController.js";

import { protect } from "../../middleware/authMiddleware.js";

const router = express.Router();

// Add favourite
router.post("/:postId", protect, addFavourite);

// Remove favourite
router.delete("/:postId", protect, removeFavourite);

// Get logged-in user's favourites
router.get("/my", protect, getMyFavourites);

export default router;
