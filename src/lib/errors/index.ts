/**
 * Application error types and helpers.
 *
 * ARCHITECTURE.md §17 & Error Handling rules:
 * - Error messages must not leak sensitive data
 * - Comprehensive error handling at boundaries
 * - Consistent error responses
 */

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode = 500, code = "INTERNAL_ERROR") {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(message, 401, "UNAUTHORIZED");
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Forbidden") {
    super(message, 403, "FORBIDDEN");
  }
}

export class NotFoundError extends AppError {
  constructor(resource = "Resource") {
    super(`${resource} not found`, 404, "NOT_FOUND");
  }
}

export class ValidationError extends AppError {
  public readonly issues: Array<{ path: string[]; message: string }>;

  constructor(message = "Validation failed", issues: Array<{ path: string[]; message: string }> = []) {
    super(message, 400, "VALIDATION_ERROR");
    this.issues = issues;
  }
}

export class ConflictError extends AppError {
  constructor(message = "Conflict") {
    super(message, 409, "CONFLICT");
  }
}

/**
 * Standard API response envelope used by Server Actions.
 */
export interface ActionResult<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    issues?: Array<{ path: string[]; message: string }>;
  };
}

export function ok<T>(data: T): ActionResult<T> {
  return { success: true, data };
}

export function fail(
  code: string,
  message: string,
  issues?: Array<{ path: string[]; message: string }>
): ActionResult<never> {
  return {
    success: false,
    error: { code, message, issues },
  };
}

export function fromAppError(err: AppError): ActionResult<never> {
  return fail(err.code, err.message, "issues" in err ? (err as ValidationError).issues : undefined);
}
