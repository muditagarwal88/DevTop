/**
 * A custom error class to distinguish between expected application errors
 * and unexpected system errors. This allows us to show a friendly message
 * for known issues and a generic one for everything else.
 */
export class AppError extends Error {
  constructor(message, userMessage) {
    super(message); // The 'internal' message for developers
    this.name = 'AppError';
    this.userMessage = userMessage || 'An unexpected error occurred. Please try again.';
  }
}

/**
 * Centralized error handler.
 *
 * This function ensures all errors are handled consistently. It logs the full
 * technical error for debugging purposes and displays a clean, user-friendly
 * message to the console. It then exits the process with a failure code.
 *
 * @param {Error | AppError} error - The error object to handle.
 */
export function handleError(error) {
  // For the developer: log the full error to the console for debugging.
  console.error('\n[Full Error Log]');
  console.error(error);
  console.error('----------------\n');

  // For the user: show a clear, helpful message.
  let userMessage = 'An unexpected error occurred. Please check the log above for details.';

  if (error instanceof AppError) {
    userMessage = error.userMessage;
  }

  // Display the final message to stderr.
  console.error(`❌ Error: ${userMessage}`);

  // Exit with a failure code, which is standard practice for CLI tools.
  process.exit(1);
}