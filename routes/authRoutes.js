import express from "express";
import { validateRegistration } from "../middleware/validateAuth";
import { register } from "../controllers/authController";

const authRouter = express.Router();

authRouter.post("/register", validateRegistration, register);

export default authRouter;
