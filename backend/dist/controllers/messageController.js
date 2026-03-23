"use strict";
/*
 * Message Controller - Express Router for Message REST API endpoints.
 * Migrated from Spring Boot MessageController.java (Thymeleaf MVC) to JSON REST API.
 *
 * Original Spring Boot endpoint mappings:
 *   GET /         -> list all messages     -> GET /api/messages
 *   GET /{id}     -> view single message   -> GET /api/messages/:id
 *   POST /        -> create new message    -> POST /api/messages
 *   GET /delete/{id} -> delete message     -> DELETE /api/messages/:id
 *   GET /modify/{id} -> modify form        -> PUT /api/messages/:id
 */
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const messageService_1 = require("../services/messageService");
const messageRepository_1 = require("../repositories/messageRepository");
const database_1 = require("../config/database");
const messageValidator_1 = require("../validators/messageValidator");
const validationMiddleware_1 = require("../middleware/validationMiddleware");
/**
 * Wraps a successful response payload in the ApiResponse envelope format.
 * Ensures frontend `response.data.data` resolves correctly.
 */
function wrapResponse(data) {
    return { success: true, data, timestamp: new Date().toISOString() };
}
const router = (0, express_1.Router)();
// Initialize dependencies
const prisma = (0, database_1.getPrismaClient)();
const messageRepository = new messageRepository_1.MessageRepository(prisma);
const messageService = new messageService_1.MessageService(messageRepository);
/**
 * GET /api/messages
 * List all messages.
 * Original: GET / -> ModelAndView("messages/list", "messages", messages)
 */
router.get('/', async (req, res, next) => {
    try {
        const messages = await messageService.getAllMessages();
        res.status(200).json(wrapResponse(messages));
    }
    catch (error) {
        next(error);
    }
});
/**
 * GET /api/messages/:id
 * Get a single message by ID.
 * Original: GET /{id} -> ModelAndView("messages/view", "message", message)
 */
router.get('/:id', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            res.status(400).json({
                error: 'Bad Request',
                message: 'Invalid message ID',
                statusCode: 400,
            });
            return;
        }
        const message = await messageService.getMessageById(id);
        res.status(200).json(wrapResponse(message));
    }
    catch (error) {
        next(error);
    }
});
/**
 * POST /api/messages
 * Create a new message.
 * Original: POST / with @Valid Message -> redirect to /{message.id}
 */
router.post('/', messageValidator_1.createMessageValidation, validationMiddleware_1.handleValidationErrors, async (req, res, next) => {
    try {
        const { text, summary } = req.body;
        const message = await messageService.createMessage(text, summary);
        res.status(201).json(wrapResponse(message));
    }
    catch (error) {
        next(error);
    }
});
/**
 * PUT /api/messages/:id
 * Update an existing message.
 * Original: GET /modify/{id} -> form -> POST / (with existing id)
 */
router.put('/:id', messageValidator_1.updateMessageValidation, validationMiddleware_1.handleValidationErrors, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            res.status(400).json({
                error: 'Bad Request',
                message: 'Invalid message ID',
                statusCode: 400,
            });
            return;
        }
        const { text, summary } = req.body;
        const message = await messageService.updateMessage(id, text, summary);
        res.status(200).json(wrapResponse(message));
    }
    catch (error) {
        next(error);
    }
});
/**
 * DELETE /api/messages/:id
 * Delete a message.
 * Original: GET /delete/{id} -> messageRepository.deleteMessage(id) -> redirect to list
 */
router.delete('/:id', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            res.status(400).json({
                error: 'Bad Request',
                message: 'Invalid message ID',
                statusCode: 400,
            });
            return;
        }
        await messageService.deleteMessage(id);
        res.status(204).send();
    }
    catch (error) {
        next(error);
    }
});
exports.default = router;
//# sourceMappingURL=messageController.js.map