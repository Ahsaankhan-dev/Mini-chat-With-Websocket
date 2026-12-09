import express from "express";
import AuthController from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
    loginRateLimit,
    refreshRateLimit,
    registerRateLimit,
} from "../middlewares/rate-limit.middleware.js";


const router = express.Router();

const controller = AuthController();

// Public routes
router.post("/register", registerRateLimit, controller.RegisterUser)
router.post("/login", loginRateLimit, controller.LoginUser)
router.post("/refresh-token", refreshRateLimit, controller.RefreshToken)

// Protected routes
router.post("/logout", authMiddleware, controller.LogoutUser)
router.get("/me", authMiddleware, controller.GetCurrentUser)
router.get("/users", authMiddleware, controller.ListUsers)

// Legacy routes (keep for backward compatibility)
router.get("/getuser/:id", controller.getUser)
router.put("/changename/:id", controller.ChangeName)
router.put("/changepassword/:id", controller.ChangePassword)


export default router;
