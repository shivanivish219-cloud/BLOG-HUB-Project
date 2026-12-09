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
app.post("/api/seed", async (req, res) => {
  if (req.query.key !== "bloghub123") {
    return res.status(403).json({
      success: false,
      message: "Forbidden",
    });
  }

  try {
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
      "Backend Development Roadmap",
      "How APIs Work",
      "Understanding HTTP Methods",
      "Introduction to Git",
      "GitHub for Beginners",
      "Understanding JSON",
      "What is a Database?",
      "SQL vs NoSQL Databases",
      "Understanding MongoDB Queries",
      "MongoDB Aggregation Explained",
      "Understanding React Router",
      "React Performance Optimization",
      "Understanding useMemo",
      "Understanding useCallback",
      "JavaScript Closures Explained",
      "JavaScript Event Loop",
      "Understanding Hoisting",
      "JavaScript Scope Explained",
      "CSS Flexbox Guide",
      "CSS Grid Guide",
      "Responsive Web Design",
      "Web Development Best Practices",
      "Introduction to TypeScript",
      "Why Use TypeScript?",
      "Understanding JWT Authentication",
      "What is OAuth?",
      "API Authentication Methods",
      "Understanding Middleware",
      "Node.js Project Structure",
      "How to Build a REST API",
    ];

    const contentTemplates = [
      "This article explains important concepts that every developer should understand. We will explore the topic step by step and look at practical examples.",
      "In this guide, we will learn the fundamentals of modern web development and understand how these concepts are used in real-world applications.",
      "Developers often encounter this concept while building applications. This article provides a simple explanation along with useful examples.",
      "Building modern applications requires a good understanding of these concepts. Let's explore how they work and how you can use them in your projects.",
      "This beginner-friendly article covers the fundamentals and provides practical information that you can use while developing your next project.",
    ];

    const tags = [
      ["javascript", "web-development"],
      ["react", "frontend"],
      ["nodejs", "backend"],
      ["mongodb", "database"],
      ["api", "backend"],
      ["css", "frontend"],
      ["programming", "development"],
    ];

    const posts = [];

    for (let i = 1; i <= 200; i++) {
      const title = titles[(i - 1) % titles.length] + ` - Part ${i}`;
      const content = contentTemplates[(i - 1) % contentTemplates.length];
      const author = authors[(i - 1) % authors.length];
      const category = categories[(i - 1) % categories.length];
      const postTags = tags[(i - 1) % tags.length];

      posts.push({
        title,
        content,
        excerpt: content.substring(0, 150) + "...",
        author: author._id,
        category: category._id,
        tags: postTags,
        isPublished: true,
        isFeatured: i % 10 === 0,
        views: Math.floor(Math.random() * 1000),
        publishedAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
      });
    }

    await Post.insertMany(posts);

    return res.status(200).json({ success: true, message: "seeded" });
  } catch (error) {
    console.error("❌ Seed error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to seed database",
    });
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
