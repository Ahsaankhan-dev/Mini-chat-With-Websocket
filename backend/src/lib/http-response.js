const send = (res, statusCode, message, data = null, errors) => {
  const body = {
    success: statusCode >= 200 && statusCode < 300,
    statusCode,
    message,
    data,
  };
  if (errors !== undefined) body.errors = errors;
  return res.status(statusCode).json(body);
};

const ok = (res, data, message = "OK") => send(res, 200, message, data);
const created = (res, data, message = "Created") => send(res, 201, message, data);
const badRequest = (res, message = "Bad request", errors) =>
  send(res, 400, message, null, errors);
const unauthorized = (res, message = "Unauthorized") => send(res, 401, message);
const forbidden = (res, message = "Forbidden") => send(res, 403, message);
const notFound = (res, message = "Not found") => send(res, 404, message);
const tooManyRequests = (res, message = "Too many requests") => send(res, 429, message);
const serverError = (res, message = "Internal server error") => send(res, 500, message);

module.exports = {
  send,
  ok,
  created,
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  tooManyRequests,
  serverError,
};
