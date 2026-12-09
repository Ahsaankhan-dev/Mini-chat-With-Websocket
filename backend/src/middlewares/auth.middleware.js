import JwtUtils from "../lib/jwt.js";
import { STATUS_CODES, builderror } from "../lib/http-response.js";

const sendFailure = (res, statusCode, message) =>
    res.status(statusCode).json(builderror(message));

const authMiddleware = async (req, res, next) => {
    try {
        // Get token from cookie or Authorization header
        const token = req.cookies?.authToken
            || req.headers.authorization?.split(' ')[1]

        if (!token) {
            return sendFailure(res, STATUS_CODES.UNAUTHORIZED, 'No token provided')
        }

        const decoded = JwtUtils().verifyToken(token, 'access')
        req.user = decoded
        next()
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return sendFailure(res, STATUS_CODES.UNAUTHORIZED, 'Token expired')
        }
        if (error.name === 'JsonWebTokenError') {
            return sendFailure(res, STATUS_CODES.UNAUTHORIZED, 'Invalid token')
        }
        return sendFailure(res, STATUS_CODES.UNAUTHORIZED, 'Invalid or expired token')
    }
}

export default authMiddleware