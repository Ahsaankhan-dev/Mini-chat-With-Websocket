import JwtUtils from "../lib/jwt.js";
import { sendError } from "../lib/http-response.js";

const authMiddleware = async (req, res, next) => {
    try {
        // Get token from cookie or Authorization header
        const token = req.cookies?.authToken
            || req.headers.authorization?.split(' ')[1]

        if (!token) {
            return sendError(res, 401, 'No token provided')
        }

        const decoded = JwtUtils().verifyToken(token, 'access')
        req.user = decoded
        next()
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return sendError(res, 401, 'Token expired')
        }
        if (error.name === 'JsonWebTokenError') {
            return sendError(res, 401, 'Invalid token')
        }
        return sendError(res, 401, 'Invalid or expired token')
    }
}

export default authMiddleware