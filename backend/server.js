import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import fleetRoutes from "./routes/fleetRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import flightRoutes from "./routes/flightRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/fleet", fleetRoutes);
app.use("/api/users", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/flights", flightRoutes);

// ensure MONGO_URI is provided
const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  console.error("✖️  MONGO_URI is not defined. Please set it in your environment or .env file.");
  process.exit(1);
}

mongoose.connect(mongoUri)
  .then(() => {
    console.log("✔️  MongoDB Connected");
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
    process.exit(1);
  });
