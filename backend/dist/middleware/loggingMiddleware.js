"use strict";
/*
 * Request logging middleware for Express.
 * Uses Winston structured logger for configurable log levels and formats.
 * Logs incoming requests with method, URL, status code, and response time.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loggingMiddleware = loggingMiddleware;
const logger_1 = __importDefault(require("../utils/logger"));
/**
 * Logging middleware that logs all incoming HTTP requests.
 * Logs the method, URL, status code, and response time using structured logging.
 */
function loggingMiddleware(req, res, next) {
    const start = Date.now();
    // Log when the response finishes
    res.on('finish', () => {
        const duration = Date.now() - start;
        const logData = {
            method: req.method,
            url: req.originalUrl,
            statusCode: res.statusCode,
            duration: `${duration}ms`,
        };
        if (res.statusCode >= 500) {
            logger_1.default.error('Request completed with server error', logData);
        }
        else if (res.statusCode >= 400) {
            logger_1.default.warn('Request completed with client error', logData);
        }
        else {
            logger_1.default.info('Request completed', logData);
        }
    });
    next();
}
//# sourceMappingURL=loggingMiddleware.js.map