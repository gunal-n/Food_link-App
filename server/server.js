import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// Load env
dotenv.config();

const app = express();

// ✅ Middleware
app.use(express.json());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// ✅ Routes
import authRoutes from "./routes/auth.js";
import donationRoutes from "./routes/donations.js";
import userRoutes from "./routes/users.js";
import foodClaimRoutes from "./routes/foodclaim.js";

app.use("/api/auth", authRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/claims", foodClaimRoutes);

// ✅ Health check
app.get("/", (req, res) => {
  res.send("🚀 FoodLink server is running!");
});

// ✅ MongoDB Connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
  });
