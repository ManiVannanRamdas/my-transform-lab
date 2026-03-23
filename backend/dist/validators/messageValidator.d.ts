/**
 * Validation chain for creating a new message.
 * Validates that both text and summary are non-empty strings.
 * Trim is applied first so whitespace-only strings are caught by notEmpty.
 */
export declare const createMessageValidation: import("express-validator").ValidationChain[];
/**
 * Validation chain for updating an existing message.
 * Same validation rules as create.
 */
export declare const updateMessageValidation: import("express-validator").ValidationChain[];
//# sourceMappingURL=messageValidator.d.ts.map