import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import "dotenv/config";

const adminName = process.env.ADMIN_NAME;
const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;

try {
  if (!adminName || !adminEmail || !adminPassword) {
    throw new Error("Missing admin environment variables.");
  }

  const hashedAdminPassword = await bcrypt.hash(adminPassword, 10);

  const existingAdmin = await prisma.user.findUnique({
    where: {
      email: adminEmail,
    },
  });

  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        name: adminName,
        email: adminEmail,
        password: hashedAdminPassword,
        role: "admin",
      },
    });
  } else {
    console.log("Admin account already exists. Skipping creation.");
  }
} catch (error) {
  console.error("Admin seeding failed:", error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
