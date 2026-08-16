import jwt from "jsonwebtoken";
import User from "../features/users/userModel.js";

export const protect = async (req, res, next) => {
  try {
    // 1. Check Authorization header
    const authHeader = req.headers.authorization;

    console.log("🔐 AUTH HEADER:", authHeader);
    console.log("🔑 JWT SECRET EXISTS:", !!process.env.JWT_SECRET);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please login.",
      });
    }

    // 2. Extract token
    const token = authHeader.split(" ")[1];

    console.log("🎫 TOKEN EXISTS:", !!token);

    // 3. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("✅ DECODED TOKEN:", decoded);

    // 4. Find user
    const user = await User.findById(decoded.userId).select("-password");

    console.log("👤 USER FOUND:", !!user);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User no longer exists.",
      });
    }

    // 5. Attach user
    req.user = user;

    next();
  } catch (error) {
    console.error("❌ AUTH ERROR:", error);

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token.",
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired. Please login again.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Authentication error.",
    });
  }
};
