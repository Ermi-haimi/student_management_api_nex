import { registerUser } from "../services/authService.js";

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

export { register };
