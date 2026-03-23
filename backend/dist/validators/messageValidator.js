"use strict";
/*
 * Message validation rules using express-validator.
 * Mirrors the Java validation annotations from Message.java:
 *   @NotEmpty(message = "Message is required.") private String text;
 *   @NotEmpty(message = "Summary is required.") private String summary;
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateMessageValidation = exports.createMessageValidation = void 0;
const express_validator_1 = require("express-validator");
/**
 * Validation chain for creating a new message.
 * Validates that both text and summary are non-empty strings.
 * Trim is applied first so whitespace-only strings are caught by notEmpty.
 */
exports.createMessageValidation = [
    (0, express_validator_1.body)('text')
        .isString()
        .withMessage('Message must be a string.')
        .trim()
        .notEmpty()
        .withMessage('Message is required.'),
    (0, express_validator_1.body)('summary')
        .isString()
        .withMessage('Summary must be a string.')
        .trim()
        .notEmpty()
        .withMessage('Summary is required.'),
];
/**
 * Validation chain for updating an existing message.
 * Same validation rules as create.
 */
exports.updateMessageValidation = [
    (0, express_validator_1.body)('text')
        .isString()
        .withMessage('Message must be a string.')
        .trim()
        .notEmpty()
        .withMessage('Message is required.'),
    (0, express_validator_1.body)('summary')
        .isString()
        .withMessage('Summary must be a string.')
        .trim()
        .notEmpty()
        .withMessage('Summary is required.'),
];
//# sourceMappingURL=messageValidator.js.map