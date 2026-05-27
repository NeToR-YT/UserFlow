import { Request, Response, NextFunction } from "express";
import * as userService from "../services/userService";
import { queryParamsSchema } from "../validators/userValidator";

// ──────────────────────────────────────────────
// GET /api/users
// ──────────────────────────────────────────────
export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const params = res.locals.validated?.query ?? queryParamsSchema.parse(req.query);
    const result = await userService.getAll(params);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

// ──────────────────────────────────────────────
// GET /api/users/:id
// ──────────────────────────────────────────────
export async function getById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid user ID — must be a number" });
      return;
    }

    const user = await userService.getById(id);
    res.json(user);
  } catch (err) {
    next(err);
  }
}

// ──────────────────────────────────────────────
// POST /api/users
// ──────────────────────────────────────────────
export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await userService.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}

// ──────────────────────────────────────────────
// PATCH /api/users/:id
// ──────────────────────────────────────────────
export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid user ID — must be a number" });
      return;
    }

    const user = await userService.update(id, req.body);
    res.json(user);
  } catch (err) {
    next(err);
  }
}

// ──────────────────────────────────────────────
// DELETE /api/users/:id
// ──────────────────────────────────────────────
export async function remove(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid user ID — must be a number" });
      return;
    }

    await userService.remove(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
