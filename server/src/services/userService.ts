import { Prisma } from "@prisma/client";
import prisma from "../utils/prisma";
import type { CreateUserInput, UpdateUserInput, QueryParams } from "../validators/userValidator";

// ──────────────────────────────────────────────
// GET ALL (with search, pagination, sorting)
// ──────────────────────────────────────────────
export async function getAll(params: QueryParams) {
  const { page, limit, search, sortBy, sortOrder } = params;

  // Build WHERE clause — search across firstName, lastName, email
  const where: Prisma.UserWhereInput = search
    ? {
        OR: [
          { firstName: { contains: search, mode: "insensitive" } },
          { lastName: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
        ],
      }
    : {};

  // Run count + findMany in parallel for efficiency
  const [total, data] = await Promise.all([
    prisma.user.count({ where }),
    prisma.user.findMany({
      where,
      orderBy: { [sortBy]: sortOrder },
      skip: (page - 1) * limit,
      take: limit,
    }),
  ]);

  return {
    data,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

// ──────────────────────────────────────────────
// GET BY ID
// ──────────────────────────────────────────────
export async function getById(id: number) {
  const user = await prisma.user.findUnique({ where: { id } });

  if (!user) {
    const error: any = new Error(`User with id ${id} not found`);
    error.statusCode = 404;
    throw error;
  }

  return user;
}

// ──────────────────────────────────────────────
// CREATE
// ──────────────────────────────────────────────
export async function create(data: CreateUserInput) {
  return prisma.user.create({ data });
}

// ──────────────────────────────────────────────
// UPDATE
// ──────────────────────────────────────────────
export async function update(id: number, data: UpdateUserInput) {
  // Verify existence first to produce a friendly error
  await getById(id);

  return prisma.user.update({
    where: { id },
    data,
  });
}

// ──────────────────────────────────────────────
// DELETE
// ──────────────────────────────────────────────
export async function remove(id: number) {
  // Verify existence first to produce a friendly error
  await getById(id);

  return prisma.user.delete({ where: { id } });
}
