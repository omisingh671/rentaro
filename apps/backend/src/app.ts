import express from "express";
import cors from "cors";
import helmet from "helmet";

import { organizationResolver } from "@/middlewares/organizationResolver.js";
import { notFoundHandler } from "@/middlewares/notFoundHandler.js";
import { errorHandler } from "@/middlewares/errorHandler.js";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use(organizationResolver);

app.use(notFoundHandler);
app.use(errorHandler);
