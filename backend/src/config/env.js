const dotenv = require("dotenv");

dotenv.config();

module.exports = {
  PORT: Number.parseInt(process.env.PORT || "5000", 10),
  REDIS_URL: process.env.REDIS_URL || "redis://localhost:6379",
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:3000",
};
