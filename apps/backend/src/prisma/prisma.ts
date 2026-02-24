import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { env } from "@/config/env.js";

const adapter = new PrismaMariaDb({
  host: env.DATABASE.host,
  port: env.DATABASE.port,
  user: env.DATABASE.user,
  password: env.DATABASE.password,
  database: env.DATABASE.database,
  connectionLimit: 5,
});

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
