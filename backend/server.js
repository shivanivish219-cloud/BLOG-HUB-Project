import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/database.js";

dotenv.config();

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || "development";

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
