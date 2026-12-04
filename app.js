import express from "express";
import dotenv from "dotenv";

import studentRouter from "./routes/studentRoutes.js";
import authRouter from "./routes/authRoutes.js";

dotenv.config();

const app = express();
const PORT = 4000;

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/students", studentRouter);

function errorHandler(err, req, res, next) {
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message,
  });
}

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
