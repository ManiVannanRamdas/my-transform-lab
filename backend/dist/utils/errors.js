"use strict";
/*
 * Custom error classes for consistent error handling across the application.
 * Each error class extends a base AppError with an HTTP status code,
 * enabling the global error handler middleware to map errors to appropriate responses.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForbiddenError = exports.UnauthorizedError = exports.BusinessLogicError = exports.ValidationError = exports.NotFoundError = exports.AppError = void 0;
/**
 * Base application error class with HTTP status code support.
 * All custom errors should extend this class.
 */
class AppError extends Error {
    constructor(message, statusCode, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.name = this.constructor.name;
        // Maintains proper stack trace for where our error was thrown (only available on V8)
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}
exports.AppError = AppError;
/**
 * Error thrown when a requested resource is not found.
 * Maps to HTTP 404 Not Found.
 */
class NotFoundError extends AppError {
    constructor(message = 'Resource not found') {
        super(message, 404);
    }
}
exports.NotFoundError = NotFoundError;
/**
 * Error thrown when request validation fails.
 * Maps to HTTP 400 Bad Request.
 */
class ValidationError extends AppError {
    constructor(message = 'Validation failed', errors = []) {
        super(message, 400);
        this.errors = errors;
    }
}
exports.ValidationError = ValidationError;
/**
 * Error thrown when business logic rules are violated.
 * Maps to HTTP 422 Unprocessable Entity.
 */
class BusinessLogicError extends AppError {
    constructor(message = 'Business logic error') {
        super(message, 422);
    }
}
exports.BusinessLogicError = BusinessLogicError;
/**
 * Error thrown when authentication fails.
 * Maps to HTTP 401 Unauthorized.
 */
class UnauthorizedError extends AppError {
    constructor(message = 'Unauthorized') {
        super(message, 401);
    }
}
exports.UnauthorizedError = UnauthorizedError;
/**
 * Error thrown when a user lacks permission for an action.
 * Maps to HTTP 403 Forbidden.
 */
class ForbiddenError extends AppError {
    constructor(message = 'Forbidden') {
        super(message, 403);
    }
}
exports.ForbiddenError = ForbiddenError;
//# sourceMappingURL=errors.js.map