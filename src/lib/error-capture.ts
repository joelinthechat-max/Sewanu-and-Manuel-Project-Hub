// Request-local error capture is intentionally not implemented with process-wide
// listeners because this application may run in an edge/serverless environment.
// The server wrapper falls back to its own generic error when no captured error exists.
let lastCapturedError: unknown;

export function captureLastError(error: unknown): void {
  lastCapturedError = error;
}

export function consumeLastCapturedError(): unknown {
  const error = lastCapturedError;
  lastCapturedError = undefined;
  return error;
}
