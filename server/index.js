import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import donationRoutes from "./routes/donationRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/api/donations", donationRoutes);

app.get("/api/health", (req, res) => {
  res.json({ message: "FoodShare API is running" });
});

const PORT = process.env.PORT || 5001;

app.use((error, req, res, next) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }

  console.error(error);
  res.status(500).json({ message: "Something went wrong" });
});

try {
  await mongoose.connect(process.env.MONGODB_URI);

  console.log("MongoDB connected successfully");

  app.listen(PORT, () => {
    console.log(`FoodShare server running on port ${PORT}`);
  });
} catch (error) {
  console.error("MongoDB connection failed:", error.message);
  process.exit(1);
}