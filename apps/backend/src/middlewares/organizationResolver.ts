import type { Request, Response, NextFunction } from "express";
import { prisma } from "@/prisma/prisma.js";
import { HttpError } from "@/shared/errors/HttpError.js";

declare global {
  namespace Express {
    interface Request {
      organizationId?: string;
    }
  }
}

export async function organizationResolver(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const slug = req.headers["x-organization-slug"]?.toString();

  if (!slug) {
    return next(new HttpError(400, "Organization slug missing"));
  }

  const org = await prisma.organization.findUnique({
    where: { slug },
  });

  if (!org || !org.isActive) {
    return next(new HttpError(404, "Organization not found"));
  }

  req.organizationId = org.id;

  next();
}
