import CreateError from "../services/CreateError.js";

function authorizeRole(allowedRoles) {
  return function (req, res, next) {
    const userRole = req.user.role;
    const validRole = allowedRoles.includes(userRole);
    if (validRole) {
      next();
    } else {
      next(new CreateError("you are not authorized", 403));
    }
  };
}

export default authorizeRole;
