// Satu Prisma Client dipakai bersama oleh controller.
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
