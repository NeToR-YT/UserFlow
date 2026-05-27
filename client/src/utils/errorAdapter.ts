import type { ApiError } from '../types/user';

/**
 * Normalizes any error into the ApiError format.
 * Handles fetch errors, JSON parse errors, and server error responses.
 */
export async function normalizeError(error: unknown): Promise<ApiError> {
  // Already an ApiError-like object
  if (
    error !== null &&
    typeof error === 'object' &&
    'message' in error &&
    'status' in error
  ) {
    return error as ApiError;
  }

  // Response object from fetch
  if (error instanceof Response) {
    try {
      const body = await error.json();
      return {
        message: body.message || body.error || `Request failed with status ${error.status}`,
        status: error.status,
        details: body.details || body.errors || undefined,
      };
    } catch {
      return {
        message: `Request failed with status ${error.status}`,
        status: error.status,
      };
    }
  }

  // Standard Error
  if (error instanceof TypeError && error.message === 'Failed to fetch') {
    return {
      message: 'Unable to connect to the server. Please check your connection.',
      status: 0,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      status: 500,
    };
  }

  // Fallback
  return {
    message: 'An unexpected error occurred.',
    status: 500,
  };
}
