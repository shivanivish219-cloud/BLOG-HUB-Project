import express from "express";
import { protect } from "../../middleware/authMiddleware.js";
import { upload } from "./fileMiddleware.js";
import { uploadFiles, getMyFiles } from "./fileController.js";

const router = express.Router();

router.post("/upload", protect, upload.array("files", 10), uploadFiles);

router.get("/my", protect, getMyFiles);

export default router;
