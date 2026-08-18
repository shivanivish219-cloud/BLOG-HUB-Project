import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import File from "./fileModel.js";

const UPLOAD_ROOT = path.resolve(process.cwd(), "uploads");

const MAX_FILE_SIZE = 75 * 1024 * 1024;

const ALLOWED_TYPES = new Set([
  // Images
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",

  // Videos
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/x-matroska",
]);

const safeOriginalName = (name = "file") => {
  return (
    path
      .basename(name)
      .replace(/[^a-zA-Z0-9._ -]/g, "_")
      .slice(0, 255) || "file"
  );
};

const extensionFor = (name, mimeType) => {
  const ext = path.extname(name).toLowerCase();

  if (ext && /^[.][a-z0-9]{1,8}$/.test(ext)) {
    return ext;
  }

  const map = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "image/svg+xml": ".svg",

    "video/mp4": ".mp4",
    "video/webm": ".webm",
    "video/quicktime": ".mov",
    "video/x-matroska": ".mkv",
  };

  return map[mimeType] || "";
};

/*
  UPLOAD FILE
*/
export const uploadFile = async (req, res) => {
  try {
    const mimeType = String(req.headers["content-type"] || "")
      .split(";")[0]
      .toLowerCase();

    if (!ALLOWED_TYPES.has(mimeType)) {
      return res.status(415).json({
        success: false,
        message: "Only image and video files are allowed.",
      });
    }

    const buffer = req.body;

    if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No file data received.",
      });
    }

    if (buffer.length > MAX_FILE_SIZE) {
      return res.status(413).json({
        success: false,
        message: "File is too large. Maximum size is 75 MB.",
      });
    }

    const originalName = safeOriginalName(req.query.filename || "file");

    const userDir = path.join(UPLOAD_ROOT, String(req.user._id));

    await fs.mkdir(userDir, {
      recursive: true,
    });

    const filename =
      `${Date.now()}-` +
      `${crypto.randomUUID()}` +
      extensionFor(originalName, mimeType);

    const filePath = path.join(userDir, filename);

    await fs.writeFile(filePath, buffer, { flag: "wx" });

    const url = `/uploads/${req.user._id}/${filename}`;

    const file = await File.create({
      owner: req.user._id,
      originalName,
      filename,
      mimeType,
      size: buffer.length,
      url,
    });

    return res.status(201).json({
      success: true,
      message: "File uploaded successfully.",
      data: file,
    });
  } catch (error) {
    console.error("Upload file error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to upload file.",
    });
  }
};

/*
  GET MY FILES
*/
export const getMyFiles = async (req, res) => {
  try {
    const files = await File.find({
      owner: req.user._id,
    }).sort({
      createdAt: -1,
    });

    return res.json({
      success: true,
      count: files.length,
      data: files,
    });
  } catch (error) {
    console.error("Get files error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch files.",
    });
  }
};

/*
  DELETE FILE
*/
export const deleteFile = async (req, res) => {
  try {
    const file = await File.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: "File not found.",
      });
    }

    const filePath = path.join(
      UPLOAD_ROOT,
      String(req.user._id),
      file.filename,
    );

    await fs.unlink(filePath).catch((error) => {
      if (error.code !== "ENOENT") {
        throw error;
      }
    });

    await file.deleteOne();

    return res.json({
      success: true,
      message: "File removed successfully.",
    });
  } catch (error) {
    console.error("Delete file error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove file.",
    });
  }
};
