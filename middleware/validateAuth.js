import {
  checkBodyType,
  checkInvalidFields,
} from "../services/studentService.js";
import CreateError from "../services/creatError.js";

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

export { validateRegistration };
