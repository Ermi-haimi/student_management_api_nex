import jwt from "jsonwebtoken";
import CreateError from "../services/CreateError.js";

function jwtAuth(req, res, next) {
  const authParts = req.headers.authorization;
  if (!authParts) {
    return next(new CreateError("authorization header not found", 401));
  }

  const splittedParts = authParts.split(" ");
  if (
    splittedParts.length !== 2 ||
    splittedParts[0] !== "Bearer" ||
    !splittedParts[1]
  ) {
    return next(new CreateError("malformed authorization header", 401));
  }
  const token = splittedParts[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
  } catch (error) {
    return next(new CreateError("Invalid or expired token", 401));
  }

  next();
}

export { jwtAuth };
