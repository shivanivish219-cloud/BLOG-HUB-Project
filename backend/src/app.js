import express from "express";
import cors from "cors";
import postRoutes from "./features/posts/postRoutes.js";
import authorRoutes from "./features/authors/authorRoutes.js";
import categoryRoutes from "./features/categories/categoryRoutes.js";
import commentRoutes from "./features/comments/commentRoutes.js";
import authRoutes from "./features/auth/authRoutes.js";
import favouriteRoutes from "./features/favourites/favouriteRoutes.js";
import fileRoutes from "./features/files/fileRoutes.js";
import path from "path";

const app = express();

// Middleware
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use("/uploads", express.static("uploads"));

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    optionsSuccessStatus: 200,
  }),
);

// Logging
app.use((req, res, next) => {
  console.log(`📝 ${req.method} ${req.path}`);
  next();
});

// Routes
app.use("/api/posts", postRoutes);
app.use("/api/authors", authorRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/favourites", favouriteRoutes);
app.use("/api/files", fileRoutes);

app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running! ✅",
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.path}`,
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error("❌ Error:", error);
  res.status(error.status || 500).json({
    success: false,
    message: error.message || "Internal server error",
  });
});

export default app;
