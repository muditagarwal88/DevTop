class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function handleResponse(response) {
  if (response.ok) {
    // A 204 No Content response has no body to parse.
    if (response.status === 204) {
      return null;
    }
    return response.json();
  }

  let serverMessage = `Request failed with status: ${response.status}`;
  try {
    const errorBody = await response.json();
    // Use the server's specific error message if it provides one.
    serverMessage = errorBody.message || serverMessage;
  } catch (e) {
    // Ignore if the response body isn't valid JSON.
  }

  // This is our centralized logic for creating user-friendly error messages.
  let userFriendlyMessage = "An unexpected error occurred. Please try again.";

  if (response.status >= 500) {
    userFriendlyMessage = "There's a problem with our server. Please try again in a few moments.";
  } else if (response.status === 404) {
    userFriendlyMessage = "We couldn't find what you were looking for.";
  } else if (response.status === 401 || response.status === 403) {
    userFriendlyMessage = "You don't have permission to do that.";
  } else if (response.status >= 400) {
    // For other client-side errors (like validation), the server's message is often best.
    userFriendlyMessage = serverMessage;
  }

  throw new ApiError(userFriendlyMessage, response.status);
}

async function apiFetch(endpoint, options = {}) {
  const { body, ...customConfig } = options;

  const headers = { 'Content-Type': 'application/json' };

  const config = {
    method: body ? 'POST' : 'GET',
    ...customConfig,
    headers: {
      ...headers,
      ...customConfig.headers,
    },
  };

  if (body) {
    config