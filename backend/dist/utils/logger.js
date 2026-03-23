"use strict";
/*
 * Structured logging utility using Winston.
 * Provides configurable log levels, JSON formatting for production,
 * and human-readable formatting for development.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const winston_1 = __importDefault(require("winston"));
const { combine, timestamp, printf, colorize, json } = winston_1.default.format;
/**
 * Custom log format for development: colorized, human-readable output.
 */
const devFormat = combine(colorize(), timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), printf(({ timestamp, level, message, ...meta }) => {
    const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
    return `[${timestamp}] ${level}: ${message}${metaStr}`;
}));
/**
 * Production log format: structured JSON for log aggregation tools.
 */
const prodFormat = combine(timestamp(), json());
/**
 * Determine log level from environment variable or default based on NODE_ENV.
 */
const logLevel = process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'debug');
/**
 * Winston logger instance.
 * - Development: Colorized console output with timestamps
 * - Production: JSON-formatted output for structured log aggregation
 * - Test: Silent to avoid noisy test output
 */
const logger = winston_1.default.createLogger({
    level: logLevel,
    format: process.env.NODE_ENV === 'production' ? prodFormat : devFormat,
    transports: [
        new winston_1.default.transports.Console({
            silent: process.env.NODE_ENV === 'test',
        }),
    ],
    // Do not exit on unhandled errors
    exitOnError: false,
});
exports.default = logger;
//# sourceMappingURL=logger.js.map