import { PrismaClient } from '@prisma/client';
/**
 * Returns the singleton PrismaClient instance.
 * Creates a new instance if one does not exist.
 */
export declare function getPrismaClient(): PrismaClient;
/**
 * Disconnects the PrismaClient gracefully.
 * Should be called during application shutdown.
 */
export declare function disconnectPrisma(): Promise<void>;
export default getPrismaClient;
//# sourceMappingURL=database.d.ts.map