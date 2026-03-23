"use strict";
/*
 * Express application configuration.
 * Sets up the middleware stack, routes, and error handling.
 *
 * Middleware order:
 * 1. Helmet (security headers)
 * 2. CORS
 * 3. JSON body parser
 * 4. URL-encoded body parser
 * 5. Logging middleware
 * 6. Routes
 * 7. Error handler (must be last)
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const env_1 = __importDefault(require("./config/env"));
const messageController_1 = __importDefault(require("./controllers/messageController"));
const errorHandler_1 = require("./middleware/errorHandler");
const loggingMiddleware_1 = require("./middleware/loggingMiddleware");
const app = (0, express_1.default)();
// Security headers
app.use((0, helmet_1.default)());
// CORS configuration
app.use((0, cors_1.default)({
    origin: env_1.default.CORS_ORIGINS,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}));
// Body parsing middleware
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Request logging
app.use(loggingMiddleware_1.loggingMiddleware);
// API routes
app.use('/api/messages', messageController_1.default);
// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});
// Swagger UI documentation
const swaggerPath = path_1.default.resolve(process.cwd(), 'swagger.json');
if (fs_1.default.existsSync(swaggerPath)) {
    const swaggerDocument = JSON.parse(fs_1.default.readFileSync(swaggerPath, 'utf-8'));
    app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerDocument));
}
// Global error handler (must be last middleware)
app.use(errorHandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map