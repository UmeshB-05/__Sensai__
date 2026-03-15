import { PrismaClient } from "./generated/prisma/client"; // Path to your generated folder

const globalForPrisma = globalThis;
export const db = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
// if (process.env.NODE_ENV !== "production") {
//     globalForPrisma.prisma = db;
// }
// import { PrismaClient } from "@prisma/client";

// export const db = new PrismaClient();

// if (process.env.NODE_ENV !== "production") {
//     globalThis.prisma = db;
// }
