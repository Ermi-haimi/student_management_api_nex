import {
  checkBodyType,
  checkInvalidFields,
} from "../services/studentService.js";
import CreateError from "../services/CreateError.js";

function validateRegistration(req, res, next) {
  try {
    const newUser = req.body;
    checkBodyType(newUser);
    checkInvalidFields(newUser, ["name", "email", "password"]);

    if (
      !Object.hasOwn(newUser, "name") ||
      typeof newUser.name !== "string" ||
      !Object.hasOwn(newUser, "email") ||
      typeof newUser.email !== "string" ||
      !Object.hasOwn(newUser, "password") ||
      typeof newUser.password !== "string"
    ) {
      throw new CreateError("all fields must be non empty string", 400);
    }
    if (newUser.name.trim().length === 0 || newUser.email.trim().length === 0) {
      throw new CreateError(
        "name or email is empty, both cannot be empty",
        400,
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newUser.email.trim())) {
      throw new CreateError("Invalid email format", 400);
    }

    const password = newUser.password;
    if (password.length < 8 || password.trim() === "") {
      throw new CreateError("Password must be atleat 8 characters", 400);
    }

    next();
  } catch (err) {
    next(err);
  }
}

function validateLogin(req, res, next) {
  try {
    const newUser = req.body;
    checkBodyType(newUser);
    checkInvalidFields(newUser, ["email", "password"]);

    if (
      !Object.hasOwn(newUser, "email") ||
      typeof newUser.email !== "string" ||
      !Object.hasOwn(newUser, "password") ||
      typeof newUser.password !== "string"
    ) {
      throw new CreateError(
        "Email and Password must be non empty strings",
        400,
      );
    }

    let email = newUser.email.trim().toLowerCase();
    let password = newUser.password;
    if (password.trim().length === 0 || email.trim().length === 0) {
      throw new CreateError(
        "email or password is empty, both cannot be empty",
        400,
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      throw new CreateError("Invalid email format", 400);
    }

    req.validatedUser = {
      email: email,
      password: password,
    };

    next();
  } catch (err) {
    next(err);
  }
}

export { validateRegistration, validateLogin };
