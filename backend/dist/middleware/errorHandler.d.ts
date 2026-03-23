import { Request, Response, NextFunction } from 'express';
/**
 * Global error handler middleware.
 * Must be registered as the last middleware in the Express application.
 *
 * Error response format:
 * {
 *   error: string,      // Error type name
 *   message: string,     // Human-readable error message
 *   statusCode: number,  // HTTP status code
 *   errors?: Array,      // Optional field-level validation errors
 *   stack?: string       // Stack trace (development only)
 * }
 */
export declare function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void;
//# sourceMappingURL=errorHandler.d.ts.map