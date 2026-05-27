import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

/**
 * Middleware factory that validates part of the request against a Zod schema.
 *
 * @param schema  - The Zod schema to validate against
 * @param source  - Which part of the request to validate ("body" | "query" | "params")
 */
export function validateRequest(
  schema: ZodSchema,
  source: "body" | "query" | "params" = "body"
) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req[source]);

      // Store parsed (coerced / defaulted) values in res.locals
      // so downstream handlers receive clean data.
      if (!res.locals.validated) res.locals.validated = {};
      res.locals.validated[source] = parsed;

      // For body, we can safely overwrite
      if (source === "body") {
        req.body = parsed;
      }

      next();
    } catch (err) {
      next(err); // Will be caught by errorHandler
    }
  };
}
