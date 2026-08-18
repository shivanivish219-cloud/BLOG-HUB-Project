import express from "express";

import { protect } from "../../middleware/authMiddleware.js";

import { uploadFile, getMyFiles, deleteFile } from "./fileController.js";

const router = express.Router();

/*
  Upload image/video
*/
router.post(
  "/upload",
  protect,

  express.raw({
    type: () => true,
    limit: "75mb",
  }),

  uploadFile,
);

/*
  Get logged-in user's files
*/
router.get("/my", protect, getMyFiles);

/*
  Delete logged-in user's own file
*/
router.delete("/:id", protect, deleteFile);

export default router;
