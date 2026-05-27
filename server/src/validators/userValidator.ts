import { z } from "zod";

// ---------- Create User ----------
export const createUserSchema = z.object({
  firstName: z
    .string({ required_error: "First name is required" })
    .min(2, "First name must be at least 2 characters"),
  lastName: z
    .string({ required_error: "Last name is required" })
    .min(2, "Last name must be at least 2 characters"),
  email: z
    .string({ required_error: "Email is required" })
    .email("Invalid email address"),
  phone: z.string().nullable().optional(),
  role: z.enum(["admin", "user", "manager"], {
    errorMap: () => ({ message: "Role must be admin, user, or manager" }),
  }),
  department: z.string().nullable().optional(),
  isActive: z.boolean().default(true),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

// ---------- Update User (all fields optional) ----------
export const updateUserSchema = createUserSchema.partial();

export type UpdateUserInput = z.infer<typeof updateUserSchema>;

// ---------- Query Params ----------
export const queryParamsSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().optional(),
  sortBy: z
    .enum(["id", "firstName", "lastName", "email", "role", "department", "createdAt", "updatedAt"])
    .default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export type QueryParams = z.infer<typeof queryParamsSchema>;
