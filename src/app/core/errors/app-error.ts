export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly originalError?: unknown
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class NetworkError extends AppError {
  constructor(originalError?: unknown) {
    super('Error de conexión. Por favor, verifica tu conexión a internet.', 'NETWORK_ERROR', originalError);
    this.name = 'NetworkError';
  }
}

export class ApiError extends AppError {
  constructor(statusCode: number, originalError?: unknown) {
    super(
      `Error del servidor (${statusCode}). Por favor, inténtalo de nuevo más tarde.`,
      'API_ERROR',
      originalError
    );
    this.name = 'ApiError';
  }
}

export class ValidationError extends AppError {
  constructor(message: string, originalError?: unknown) {
    super(message, 'VALIDATION_ERROR', originalError);
    this.name = 'ValidationError';
  }
}

export function handleError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error) {
    if (error.message.includes('NetworkError') || error.message.includes('fetch')) {
      return new NetworkError(error);
    }
  }

  return new AppError(
    'Ha ocurrido un error inesperado.',
    'UNKNOWN_ERROR',
    error
  );
}