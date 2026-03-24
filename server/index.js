import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import route from "./routes/userRoutes.js";

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
dotenv.config();

// Routes
app.use("/api", route);

// Env variables
const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;

// MongoDB Connection
mongoose
  .connect(MONGOURL)
  .then(() => {
    console.log("DB Connected Successfully....");

    app.listen(PORT, () => {
      console.log(`Server is running on port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });