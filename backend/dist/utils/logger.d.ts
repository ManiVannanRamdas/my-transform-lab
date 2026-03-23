import winston from 'winston';
/**
 * Winston logger instance.
 * - Development: Colorized console output with timestamps
 * - Production: JSON-formatted output for structured log aggregation
 * - Test: Silent to avoid noisy test output
 */
declare const logger: winston.Logger;
export default logger;
//# sourceMappingURL=logger.d.ts.map