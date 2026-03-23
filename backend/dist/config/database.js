"use strict";
/*
 * PrismaClient singleton for database connection management.
 * Ensures a single PrismaClient instance is shared across the application
 * and provides graceful shutdown support.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClient = getPrismaClient;
exports.disconnectPrisma = disconnectPrisma;
const client_1 = require("@prisma/client");
let prisma;
/**
 * Returns the singleton PrismaClient instance.
 * Creates a new instance if one does not exist.
 */
function getPrismaClient() {
    if (!prisma) {
        prisma = new client_1.PrismaClient({
            log: process.env.NODE_ENV === 'development'
                ? ['query', 'info', 'warn', 'error']
                : ['error'],
        });
    }
    return prisma;
}
/**
 * Disconnects the PrismaClient gracefully.
 * Should be called during application shutdown.
 */
async function disconnectPrisma() {
    if (prisma) {
        await prisma.$disconnect();
    }
}
exports.default = getPrismaClient;
//# sourceMappingURL=database.js.map