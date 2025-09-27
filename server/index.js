import express from "express";
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

import cookieParser from "cookie-parser";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

app.use("/auth", authRoutes);

// app.get("/", (req, res) => {
//   res.json({ message: " API running" });
// });

const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`server running on ${PORT} `));
  })
  .catch((err) => {
    console.log(err);
  });
