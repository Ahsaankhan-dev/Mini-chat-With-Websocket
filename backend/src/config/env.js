import dotenv from "dotenv";

dotenv.config();

export const PORT = Number.parseInt(process.env.PORT || "5000", 10);
export const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";
export const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";
