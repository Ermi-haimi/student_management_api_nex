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
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";

  if (err.code === "P2002") {
    statusCode = 409;
    message = "A record with this information already exists.";
  }

  if (err.code === "P2025") {
    statusCode = 404;
    message = "The requested record was not found.";
  }

  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal server error" : message,
  });
}

export default errorHandler;
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
