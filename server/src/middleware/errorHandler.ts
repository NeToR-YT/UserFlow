import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";

/**
 * Centralized error-handling middleware.
 * Handles Zod validation errors, Prisma client errors, and custom errors.
 */
export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  // ── Zod validation errors ──────────────────────────
  if (err instanceof ZodError) {
    const details = err.errors.map((e) => ({
      field: e.path.join("."),
      message: e.message,
    }));

    res.status(400).json({
      error: "Validation failed",
      details,
    });
    return;
  }

  // ── Prisma known request errors ────────────────────
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      // Unique constraint violation
      case "P2002": {
        const target = (err.meta?.target as string[]) ?? [];
        res.status(409).json({
          error: `A record with that ${target.join(", ")} already exists`,
          details: { code: err.code, target },
        });
        return;
      }

      // Record not found (update / delete on non-existent row)
      case "P2025": {
        res.status(404).json({
          error: "Record not found",
          details: { code: err.code },
        });
        return;
      }

      default: {
        res.status(400).json({
          error: "Database request error",
          details: { code: err.code, message: err.message },
        });
        return;
      }
    }
  }

  // ── Custom errors with statusCode ──────────────────
  if (err.statusCode) {
    res.status(err.statusCode).json({
      error: err.message || "An error occurred",
    });
    return;
  }

  // ── Fallback — unexpected / internal errors ────────
  console.error("Unhandled error:", err);
  res.status(500).json({
    error: "Internal server error",
  });
}
