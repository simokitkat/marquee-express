import type { NextFunction, Request, Response } from "express";
import type { ZodError, ZodType } from "zod";

function sendInvalid(res: Response, error: ZodError) {
  return res.status(400).json({
    error: "Invalid request",
    details: error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    })),
  });
}

export function validate(schema: { params?: ZodType; body?: ZodType }) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (schema.params) {
      const result = schema.params.safeParse(req.params);

      if (!result.success) {
        return sendInvalid(res, result.error);
      }

      res.locals.params = result.data;
    }

    if (schema.body) {
      if (!req.is("application/json")) {
        return res.status(415).json({
          error: "Send the body as JSON, with Content-Type: application/json",
        });
      }

      const result = schema.body.safeParse(req.body);

      if (!result.success) {
        return sendInvalid(res, result.error);
      }

      res.locals.body = result.data;
    }

    next();
  };
}
