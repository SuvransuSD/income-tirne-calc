import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development"
      ? ["query", "error", "warn"]
      : ["error"],
    datasources: {
      db: {
        url: process.env.DATABASE_URL,
      },
    },
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

// Optimize connection handling for serverless
export async function connectDB() {
  try {
    await prisma.$connect();
  } catch (error) {
    console.error("Database connection failed:", error);
    throw error;
  }
}

export async function disconnectDB() {
  await prisma.$disconnect();
}
