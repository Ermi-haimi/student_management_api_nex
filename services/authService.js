import bcrypt from "bcrypt";
import CreateError from "./CreateError.js";
import prisma from "../config/prisma.js";

async function registerUser(userData) {
  const email = userData.email.trim().toLowerCase();

  const hashedPassword = await bcrypt.hash(userData.password, 10);

  const createdUser = await prisma.user.create({
    data: {
      name: userData.name.trim(),
      email: email,
      password: hashedPassword,
      role: "user",
    },
    omit: {
      password: true,
    },
  });

  return createdUser;
}

async function loginUser(user) {
  const email = user.email;
  const filledPassword = user.password;

  const userToLogin = await prisma.user.findUnique({
    where: { email },
  });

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

async function getCurrentUser(id) {
  const user = await prisma.user.findUnique({
    where: { id: Number(id) },
    omit: { password: true },
  });
  if (!user) {
    throw new CreateError("User Not Found", 404);
  }
  return user;
}

export { registerUser, loginUser, getCurrentUser };
