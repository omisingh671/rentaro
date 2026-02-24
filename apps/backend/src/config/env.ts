import "dotenv/config";
import { z } from "zod";

const rawEnvSchema = z.object({
  PORT: z.string().default("4000"),
  NODE_ENV: z.enum(["development", "production"]).default("development"),

  DATABASE_HOST: z.string(),
  DATABASE_PORT: z.string(),
  DATABASE_USER: z.string(),
  DATABASE_PASSWORD: z.string(),
  DATABASE_NAME: z.string(),
});

const raw = rawEnvSchema.parse(process.env);

export const env = {
  PORT: Number(raw.PORT),
  NODE_ENV: raw.NODE_ENV,

  DATABASE: {
    host: raw.DATABASE_HOST,
    port: Number(raw.DATABASE_PORT),
    user: raw.DATABASE_USER,
    password: raw.DATABASE_PASSWORD,
    database: raw.DATABASE_NAME,
  },
} as const;
