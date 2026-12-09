const STATUS_CODES = {
  "OK": 200,
  "CREATED": 201,
  "BAD_REQUEST": 400,
  "UNAUTHORIZED": 401,
  "CONFLICT": 409,
  "UNPROCESSABLE_ENTITY": 422,
  "TOO_MANY_REQUESTS": 429,
  "FORBIDDEN": 403,
  "NOT_FOUND": 404,
  "INTERNAL_SERVER_ERROR": 500
};

const buildresponse = (message = "Success", data = null, meta = null) => {
    const response = {
        success: true,
        message,
        data
    };

    if (meta) {
        response.meta = meta;
    }

    return response;
};


const builderror = (message = "Something went wrong", errors = null, debugError = null) => {
    const response = {
        success: false,
        message
    };

    if (errors) {
        response.errors = errors;
    }

    
    if (debugError && process.env.NODE_ENV === "development") {
        response.debug = debugError.message || debugError;
    }

    return response;
};

const serviceError = (statusCode, message, errors = null) => ({
    statusCode,
    message,
    errors,
});

const serviceSuccess = (statusCode, message, data = null) => ({
    statusCode,
    message,
    data,
});

const validationError = (statusCode, message) => ({ statusCode, message });

export {
    STATUS_CODES,
    buildresponse,
    builderror,
    serviceError,
    serviceSuccess,
    validationError
};