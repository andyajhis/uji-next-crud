import { PrismaClient } from "@prisma/client";

export const db = globalThis.prisma ?? (globalThis.prisma = new PrismaClient());
