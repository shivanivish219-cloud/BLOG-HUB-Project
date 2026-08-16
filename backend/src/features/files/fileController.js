import fs from "fs";
import path from "path";

export const uploadFiles = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No files uploaded",
      });
    }

    const files = req.files.map((file) => ({
      originalName: file.originalname,
      filename: file.filename,
      path: file.path,
      size: file.size,
      type: file.mimetype,
      url: `/uploads/${req.user._id}/${file.filename}`,
    }));

    res.status(201).json({
      success: true,
      message: "Files uploaded successfully",
      files,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "File upload failed",
    });
  }
};

export const getMyFiles = async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const uploadDir = path.join("uploads", userId);

    if (!fs.existsSync(uploadDir)) {
      return res.json({
        success: true,
        files: [],
      });
    }

    const files = fs.readdirSync(uploadDir).map((filename) => {
      const filePath = path.join(uploadDir, filename);
      const stats = fs.statSync(filePath);

      return {
        filename,
        size: stats.size,
        url: `/uploads/${userId}/${filename}`,
      };
    });

    res.json({
      success: true,
      files,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to read files",
    });
  }
};
