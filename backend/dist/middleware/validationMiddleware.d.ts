import { Request, Response, NextFunction } from 'express';
/**
 * Middleware that checks for express-validator validation errors.
 * If errors exist, returns a 400 response with the error details.
 * If no errors, passes control to the next middleware.
 */
export declare function handleValidationErrors(req: Request, res: Response, next: NextFunction): void;
//# sourceMappingURL=validationMiddleware.d.ts.map