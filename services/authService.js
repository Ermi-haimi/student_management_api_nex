import users from "../data/users.js";
import bcrypt from "bcrypt";
import CreateError from "./CreateError.js";
import { checkDuplicateEmail } from "./studentService.js";

async function registerUser(userData) {
  checkDuplicateEmail(users, userData);
  const email = userData.email.trim().toLowerCase();

  const ids = users.map((user) => user.id);
  const newPassword = userData.password;

  const createdUser = {
    role: "user",
    id: ids.length > 0 ? Math.max(...ids) + 1 : 1,
    name: userData.name.trim(),
    email: email,
    password: await bcrypt.hash(newPassword, 10),
  };

  users.push(createdUser);
  const { password, ...userWithoutPassword } = createdUser;
  return userWithoutPassword;
}
