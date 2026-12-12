import users from "../data/users.js";
import bcrypt from "bcrypt";
import { checkDuplicateEmail } from "./studentService.js";
import CreateError from "./CreateError.js";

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

async function loginUser(user) {
  const email = user.email;
  const filledPassword = user.password;

  const userToLogin = users.find((u) => u.email === email);

  if (!userToLogin) {
    throw new CreateError("Email or Password is incorrect", 401);
  }
  const isPasswordValid = await bcrypt.compare(
    filledPassword,
    userToLogin.password,
  );

  if (!isPasswordValid) {
    throw new CreateError("Email or Password is incorrect", 401);
  }

  const { password, ...userWithoutPassword } = userToLogin;
  return userWithoutPassword;
}

function getCurrentUser(id) {
  const user = users.find((u) => u.id === id);
  if (!user) {
    throw new CreateError("User Not Found", 404);
  }
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

export { registerUser, loginUser, getCurrentUser };
