import { STATUS_CODES, builderror } from "../lib/http-response.js";

const createRateLimit = ({ windowMs, maxRequests, message }) => {
    const requestsByIp = new Map();
    const cleanupTimer = setInterval(() => {
        const now = Date.now();
        for (const [ip, entry] of requestsByIp) {
            if (entry.resetAt <= now) requestsByIp.delete(ip);
        }
    }, windowMs);
    cleanupTimer.unref();

    return (req, res, next) => {
        const now = Date.now();
        const ip = req.ip || req.socket.remoteAddress || "unknown";
        let entry = requestsByIp.get(ip);

        if (!entry || entry.resetAt <= now) {
            entry = { count: 0, resetAt: now + windowMs };
            requestsByIp.set(ip, entry);
        }

        entry.count += 1;
        if (entry.count > maxRequests) {
            const retryAfterSeconds = Math.ceil((entry.resetAt - now) / 1000);
            res.set("Retry-After", String(retryAfterSeconds));
            return res
                .status(STATUS_CODES.TOO_MANY_REQUESTS)
                .json(builderror(message));
        }

        return next();
    };
};

const loginRateLimit = createRateLimit({
    windowMs: 15 * 60 * 1000,
    maxRequests: 10,
    message: "Too many login attempts. Please try again later.",
});

const registerRateLimit = createRateLimit({
    windowMs: 60 * 60 * 1000,
    maxRequests: 5,
    message: "Too many registration attempts. Please try again later.",
});

const refreshRateLimit = createRateLimit({
    windowMs: 15 * 60 * 1000,
    maxRequests: 30,
    message: "Too many token refresh attempts. Please try again later.",
});

export { createRateLimit, loginRateLimit, registerRateLimit, refreshRateLimit };
