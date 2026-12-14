
import prisma from "./prisma.js";

try {
  await prisma.$connect();
  console.log("PostgreSQL connected successfully!");
} catch (error) {
  console.error("Database connection failed:", error);
} finally {
  await prisma.$disconnect();
}
