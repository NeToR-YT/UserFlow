import { Router } from "express";
import * as userController from "../controllers/userController";
import { validateRequest } from "../middleware/validateRequest";
import {
  createUserSchema,
  updateUserSchema,
  queryParamsSchema,
} from "../validators/userValidator";

const router = Router();

// GET    /            — list users (with search, pagination, sort)
router.get("/", validateRequest(queryParamsSchema, "query"), userController.getAll);

// GET    /:id         — get a single user
router.get("/:id", userController.getById);

// POST   /            — create a new user
router.post("/", validateRequest(createUserSchema, "body"), userController.create);

// PATCH  /:id         — update an existing user
router.patch("/:id", validateRequest(updateUserSchema, "body"), userController.update);

// DELETE /:id         — delete a user
router.delete("/:id", userController.remove);

export default router;
