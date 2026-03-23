"use strict";
/*
 * Server entry point.
 * Starts the Express application, connects to Prisma,
 * and handles graceful shutdown on SIGTERM/SIGINT.
 *
 * Equivalent to Java SampleWebUiApplication.main():
 *   SpringApplication.run(SampleWebUiApplication.class, args);
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const env_1 = __importDefault(require("./config/env"));
const database_1 = require("./config/database");
const prisma = (0, database_1.getPrismaClient)();
async function startServer() {
    try {
        // Connect to the database
        await prisma.$connect();
        console.log('[INFO] Database connected successfully');
        // Start the HTTP server
        const server = app_1.default.listen(env_1.default.PORT, () => {
            console.log(`[INFO] Server is running on port ${env_1.default.PORT}`);
            console.log(`[INFO] Environment: ${env_1.default.NODE_ENV}`);
            console.log(`[INFO] API docs available at http://localhost:${env_1.default.PORT}/api-docs`);
            console.log(`[INFO] Health check at http://localhost:${env_1.default.PORT}/api/health`);
        });
        // Graceful shutdown handlers
        const shutdown = async (signal) => {
            console.log(`\n[INFO] Received ${signal}. Starting graceful shutdown...`);
            server.close(async () => {
                console.log('[INFO] HTTP server closed');
                await (0, database_1.disconnectPrisma)();
                console.log('[INFO] Database connection closed');
                process.exit(0);
            });
            // Force exit after 10 seconds if graceful shutdown fails
            setTimeout(() => {
                console.error('[ERROR] Forced shutdown after timeout');
                process.exit(1);
            }, 10000);
        };
        process.on('SIGTERM', () => shutdown('SIGTERM'));
        process.on('SIGINT', () => shutdown('SIGINT'));
    }
    catch (error) {
        console.error('[ERROR] Failed to start server:', error);
        await (0, database_1.disconnectPrisma)();
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=server.js.map