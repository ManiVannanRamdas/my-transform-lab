"use strict";
/*
 * Environment configuration module.
 * Loads and validates environment variables using dotenv.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
// Load environment variables from .env file
dotenv_1.default.config({ path: path_1.default.resolve(process.cwd(), '.env') });
/**
 * Validates that all required environment variables are present.
 * Throws an error with details of missing variables if validation fails.
 */
function validateEnv() {
    const requiredVars = ['DATABASE_URL', 'JWT_SECRET'];
    const missingVars = requiredVars.filter((varName) => !process.env[varName]);
    if (missingVars.length > 0) {
        throw new Error(`Missing required environment variables: ${missingVars.join(', ')}. ` +
            'Please check your .env file or environment configuration.');
    }
    const corsOrigins = process.env.CORS_ORIGINS
        ? process.env.CORS_ORIGINS.split(',').map((origin) => origin.trim())
        : ['http://localhost:3000', 'http://localhost:5173'];
    return {
        DATABASE_URL: process.env.DATABASE_URL,
        PORT: parseInt(process.env.PORT || '3000', 10),
        JWT_SECRET: process.env.JWT_SECRET,
        CORS_ORIGINS: corsOrigins,
        NODE_ENV: process.env.NODE_ENV || 'development',
    };
}
exports.env = validateEnv();
exports.default = exports.env;
//# sourceMappingURL=env.js.map