import jwt from "jsonwebtoken";
import {
  getCurrentUser,
  loginUser,
  registerUser,
} from "../services/authService.js";

async function register(req, res, next) {
  try {
    const user = await registerUser(req.body);
    res.status(201).json({
      success: true,
      message: "Registration successful",
      createdUser: user,
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const user = await loginUser(req.validatedUser);
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      createdUser: user,
      jwtToken: token,
    });
  } catch (err) {
    next(err);
  }
}

async function getMe(req, res, next) {
  try {
    const userId = req.user.id;
    const user = await getCurrentUser(userId);

    res.status(200).json({
      success: true,
      message: "current user found",
      currentUser: user,
    });
  } catch (err) {
    next(err);
  }
}

function logout(req, res) {
  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
}

export { register, login, getMe, logout };
