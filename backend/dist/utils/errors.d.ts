/**
 * Base application error class with HTTP status code support.
 * All custom errors should extend this class.
 */
export declare class AppError extends Error {
    readonly statusCode: number;
    readonly isOperational: boolean;
    constructor(message: string, statusCode: number, isOperational?: boolean);
}
/**
 * Error thrown when a requested resource is not found.
 * Maps to HTTP 404 Not Found.
 */
export declare class NotFoundError extends AppError {
    constructor(message?: string);
}
/**
 * Error thrown when request validation fails.
 * Maps to HTTP 400 Bad Request.
 */
export declare class ValidationError extends AppError {
    readonly errors: Array<{
        field: string;
        message: string;
    }>;
    constructor(message?: string, errors?: Array<{
        field: string;
        message: string;
    }>);
}
/**
 * Error thrown when business logic rules are violated.
 * Maps to HTTP 422 Unprocessable Entity.
 */
export declare class BusinessLogicError extends AppError {
    constructor(message?: string);
}
/**
 * Error thrown when authentication fails.
 * Maps to HTTP 401 Unauthorized.
 */
export declare class UnauthorizedError extends AppError {
    constructor(message?: string);
}
/**
 * Error thrown when a user lacks permission for an action.
 * Maps to HTTP 403 Forbidden.
 */
export declare class ForbiddenError extends AppError {
    constructor(message?: string);
}
//# sourceMappingURL=errors.d.ts.map