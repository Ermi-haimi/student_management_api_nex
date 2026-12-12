import express from "express";
import {
  validateLogin,
  validateRegistration,
} from "../middleware/validateAuth.js";
import {
  getMe,
  login,
  logout,
  register,
} from "../controllers/authController.js";
import { jwtAuth } from "../middleware/authMiddleware.js";

const authRouter = express.Router();

authRouter.get("/me", jwtAuth, getMe);

authRouter.post("/register", validateRegistration, register);

authRouter.post("/login", validateLogin, login);

authRouter.post("/logout", jwtAuth, logout);

export default authRouter;
