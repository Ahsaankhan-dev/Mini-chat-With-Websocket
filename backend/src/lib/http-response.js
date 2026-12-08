export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER: 500,
};

export const buildResponse = (message = "Success", data = null, meta = null) => {
  const response = { success: true, message, data };
  if (meta) response.meta = meta;
  return response;
};

export const buildError = (message = "Something went wrong", errors = null, debugError = null) => {
  const response = { success: false, message };
  if (errors) response.errors = errors;
  if (debugError && process.env.NODE_ENV === "development") {
    response.debug = debugError.message || debugError;
  }
  return response;
};
