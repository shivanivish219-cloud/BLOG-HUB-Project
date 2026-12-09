import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/database.js";
import Author from "./src/features/authors/authorModel.js";
import Category from "./src/features/categories/categoryModel.js";
import Post from "./src/features/posts/postModel.js";

dotenv.config();

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || "development";

// Temporary seed route (remove after seeding production DB)
app.get("/api/seed", async (req, res) => {
  try {
    if (req.query.key !== "bloghub123") {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    await Author.deleteMany({});
    await Category.deleteMany({});
    await Post.deleteMany({});

    const authors = await Author.insertMany([
      {
        name: "John Doe",
        email: "john@example.com",
        bio: "Frontend developer and blogger",
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        bio: "Full-stack developer and technology writer",
      },
      {
        name: "Alex Johnson",
        email: "alex@example.com",
        bio: "Backend developer and database enthusiast",
      },
    ]);

    const categories = await Category.insertMany([
      {
        name: "Technology",
        description: "Technology related posts",
        color: "#3498db",
      },
      {
        name: "Lifestyle",
        description: "Lifestyle and personal development",
        color: "#e74c3c",
      },
      {
        name: "Travel",
        description: "Travel guides and stories",
        color: "#2ecc71",
      },
      {
        name: "Programming",
        description: "Programming and software development",
        color: "#9b59b6",
      },
      {
        name: "Database",
        description: "Database and backend development",
        color: "#f39c12",
      },
    ]);

    const titles = [
      "Getting Started with React",
      "Understanding JavaScript",
      "MongoDB for Beginners",
      "Introduction to Node.js",
      "Understanding Express.js",
      "REST API Best Practices",
      "Understanding React Hooks",
      "JavaScript Async Await Explained",
      "Understanding Promises",
      "Frontend Development Roadmap",
    ];

    const content =
      "This article explains important concepts that every developer should understand. We will explore the topic step by step and look at practical examples.";

    const posts = [];
    for (let i = 1; i <= 200; i++) {
      posts.push({
        title: titles[(i - 1) % titles.length] + ` - Part ${i}`,
        content: content,
        excerpt: content.substring(0, 150) + "...",
        author: authors[(i - 1) % authors.length]._id,
        category: categories[(i - 1) % categories.length]._id,
        tags: ["javascript", "web-development"],
        isPublished: true,
        isFeatured: i % 10 === 0,
        views: Math.floor(Math.random() * 1000),
        publishedAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
      });
    }

    await Post.insertMany(posts);

    res.json({ success: true, message: "seeded", count: posts.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Ensure /api/seed runs before the 404 catch-all registered in src/app.js
const seedLayer = app._router.stack.pop();
const notFoundIndex = app._router.stack.findIndex(
  (layer) => !layer.route && layer.handle.length === 2,
);
if (notFoundIndex !== -1) {
  app._router.stack.splice(notFoundIndex, 0, seedLayer);
} else {
  app._router.stack.push(seedLayer);
}

const startServer = async () => {
  try {
    console.log("🔧 Initializing server...");

    await connectDB();

    const server = app.listen(PORT, () => {
      console.log("🎉 SERVER STARTED!");
      console.log(`🌐 Server URL: http://localhost:${PORT}`);
      console.log(`📝 Environment: ${NODE_ENV.toUpperCase()}`);
      console.log(`📡 API: http://localhost:${PORT}/api/`);
      console.log(`✅ Health: http://localhost:${PORT}/api/health`);
    });

    process.on("SIGINT", () => {
      console.log("\n⛔ Shutting down...");

      server.close(() => {
        console.log("✅ Server closed");
        process.exit(0);
      });
    });
  } catch (error) {
    console.error("❌ Failed to start:", error.message);
    process.exit(1);
  }
};

startServer();
