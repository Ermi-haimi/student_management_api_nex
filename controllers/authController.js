import { loginUser, registerUser } from "../services/authService.js";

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
    res.status(200).json({
      success: true,
      message: "Login successful",
      createdUser: user,
    });
  } catch (err) {
    next(err);
  }
}

export { register, login };
