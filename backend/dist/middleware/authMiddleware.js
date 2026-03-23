"use strict";
/*
 * JWT Authentication Middleware.
 * Skeleton implementation for future use - the original Spring Boot app
 * had no authentication, so this is provided for extensibility.
 *
 * Verifies Bearer tokens from the Authorization header,
 * attaches decoded user info to the request object,
 * and handles missing/invalid/expired tokens.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
exports.optionalAuthMiddleware = optionalAuthMiddleware;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = __importDefault(require("../config/env"));
/**
 * Authentication middleware that verifies JWT Bearer tokens.
 * Attaches the decoded user payload to req.user if valid.
 * Returns 401 Unauthorized for missing, invalid, or expired tokens.
 */
function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        res.status(401).json({
            error: 'Unauthorized',
            message: 'No token provided',
            statusCode: 401,
        });
        return;
    }
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
        res.status(401).json({
            error: 'Unauthorized',
            message: 'Token format is invalid. Use: Bearer <token>',
            statusCode: 401,
        });
        return;
    }
    const token = parts[1];
    try {
        const decoded = jsonwebtoken_1.default.verify(token, env_1.default.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.default.TokenExpiredError) {
            res.status(401).json({
                error: 'Unauthorized',
                message: 'Token has expired',
                statusCode: 401,
            });
            return;
        }
        res.status(401).json({
            error: 'Unauthorized',
            message: 'Invalid token',
            statusCode: 401,
        });
        return;
    }
}
/**
 * Optional authentication middleware.
 * Attaches user info if a valid token is present,
 * but does not block the request if no token is provided.
 */
function optionalAuthMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        next();
        return;
    }
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
        next();
        return;
    }
    const token = parts[1];
    try {
        const decoded = jsonwebtoken_1.default.verify(token, env_1.default.JWT_SECRET);
        req.user = decoded;
    }
    catch {
        // Token is invalid but we don't block - just continue without user context
    }
    next();
}
//# sourceMappingURL=authMiddleware.js.map