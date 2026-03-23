import { Request, Response, NextFunction } from 'express';
/**
 * Decoded JWT payload interface.
 */
export interface JwtPayload {
    userId: number;
    role: string;
    iat?: number;
    exp?: number;
}
/**
 * Extend Express Request to include user property.
 */
declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload;
        }
    }
}
/**
 * Authentication middleware that verifies JWT Bearer tokens.
 * Attaches the decoded user payload to req.user if valid.
 * Returns 401 Unauthorized for missing, invalid, or expired tokens.
 */
export declare function authMiddleware(req: Request, res: Response, next: NextFunction): void;
/**
 * Optional authentication middleware.
 * Attaches user info if a valid token is present,
 * but does not block the request if no token is provided.
 */
export declare function optionalAuthMiddleware(req: Request, res: Response, next: NextFunction): void;
//# sourceMappingURL=authMiddleware.d.ts.map