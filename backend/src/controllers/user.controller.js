import UserService from "../services/user.service.js";
import { toUserDTO } from "../dto/user.dto.js";
import {
  STATUS_CODES,
  buildresponse,
  builderror,
} from "../lib/http-response.js";

const service = UserService();

const sendResponse = (res, statusCode, message, data = null, meta = null) =>
  res.status(statusCode).json(buildresponse(message, data, meta));

const sendFailure = (res, statusCode, message, errors = null, debugError = null) =>
  res.status(statusCode).json(builderror(message, errors, debugError));

const authCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
};

const setAuthCookies = (res, data) => {
  if (data.accessToken) {
    res.cookie("authToken", data.accessToken, {
      ...authCookieOptions,
      maxAge: 15 * 60 * 1000,
    });
  }
  if (data.refreshToken) {
    res.cookie("refreshToken", data.refreshToken, {
      ...authCookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }
};

const clearAuthCookies = (res) => {
  res.clearCookie("authToken", authCookieOptions);
  res.clearCookie("refreshToken", authCookieOptions);
};

const AuthController = () => {
  const RegisterUser = async (req, res) => {
    try {
      const result = await service.createUser(req.body.name, req.body.email, req.body.password);
      if (result.statusCode >= 400 || !result.data) {
        return sendFailure(
          res,
          result.statusCode || STATUS_CODES.INTERNAL_SERVER_ERROR,
          result.message,
          result.errors || null,
        );
      }

      setAuthCookies(res, result.data);
      return sendResponse(res, result.statusCode, result.message, {
        user: result.data.user,
        accessToken: result.data.accessToken,
        expiresIn: result.data.expiresIn,
      });
    } catch (error) {
      console.error("Error creating user:", error);
      return sendFailure(
        res,
        STATUS_CODES.INTERNAL_SERVER_ERROR,
        "Internal server error",
        null,
        error,
      );
    }
  };

  const LoginUser = async (req, res) => {
    try {
      const result = await service.loginUser(req.body.email, req.body.password);
      if (result.statusCode >= 400 || !result.data) {
        return sendFailure(
          res,
          result.statusCode || STATUS_CODES.INTERNAL_SERVER_ERROR,
          result.message,
          result.errors || null,
        );
      }

      setAuthCookies(res, result.data);
      return sendResponse(res, result.statusCode, result.message, {
        user: result.data.user,
        accessToken: result.data.accessToken,
        expiresIn: result.data.expiresIn,
      });
    } catch (error) {
      console.error("Error logging in user:", error);
      return sendFailure(
        res,
        STATUS_CODES.INTERNAL_SERVER_ERROR,
        "Internal server error",
        null,
        error,
      );
    }
  };

  const LogoutUser = async (req, res) => {
    try {
      const refreshToken = req.cookies?.refreshToken;
      if (req.user?.userId && refreshToken) {
        await service.logoutUser(req.user.userId, refreshToken);
      }
      clearAuthCookies(res);
      return sendResponse(res, STATUS_CODES.OK, "Logged out successfully");
    } catch (error) {
      console.error("Error logging out user:", error);
      return sendFailure(
        res,
        STATUS_CODES.INTERNAL_SERVER_ERROR,
        "Internal server error",
        null,
        error,
      );
    }
  };

  const RefreshToken = async (req, res) => {
    try {
      const refreshToken = req.cookies?.refreshToken || req.body?.refreshToken;
      const result = await service.refreshAccessToken(refreshToken);
      if (result.statusCode >= 400 || !result.data) {
        return sendFailure(
          res,
          result.statusCode || STATUS_CODES.INTERNAL_SERVER_ERROR,
          result.message,
          result.errors || null,
        );
      }

      setAuthCookies(res, result.data);
      return sendResponse(res, result.statusCode, result.message, result.data);
    } catch (error) {
      console.error("Error refreshing token:", error);
      return sendFailure(
        res,
        STATUS_CODES.INTERNAL_SERVER_ERROR,
        "Internal server error",
        null,
        error,
      );
    }
  };

  const GetCurrentUser = async (req, res) => {
    try {
      const user = await service.userById(req.user?.userId);
      if (user.statusCode) {
        return sendFailure(res, user.statusCode, user.message, user.errors || null);
      }
      return sendResponse(res, STATUS_CODES.OK, "User retrieved successfully", toUserDTO(user));
    } catch (error) {
      console.error("Error retrieving user:", error);
      return sendFailure(
        res,
        STATUS_CODES.INTERNAL_SERVER_ERROR,
        "Internal server error",
        null,
        error,
      );
    }
  };

  const ListUsers = async (req, res) => {
    try {
      const users = await service.getUsers();
      const otherUsers = users
        .filter((user) => user._id.toString() !== req.user?.userId)
        .map((user) => ({ id: user._id, name: user.name }));
      return sendResponse(res, STATUS_CODES.OK, "Users retrieved successfully", otherUsers);
    } catch (error) {
      console.error("Error retrieving users:", error);
      return sendFailure(
        res,
        STATUS_CODES.INTERNAL_SERVER_ERROR,
        "Internal server error",
        null,
        error,
      );
    }
  };

  const ChangeName = async (req, res) => {
    try {
      const result = await service.changeName(req.params.id, req.body.name);
      if (result.statusCode >= 400) {
        return sendFailure(res, result.statusCode, result.message, result.errors || null);
      }
      return sendResponse(res, result.statusCode, result.message, result.data);
    } catch (error) {
      console.error("Error updating user name:", error);
      return sendFailure(
        res,
        STATUS_CODES.INTERNAL_SERVER_ERROR,
        "Internal server error",
        null,
        error,
      );
    }
  };

  const ChangePassword = async (req, res) => {
    try {
      const result = await service.changePassword(req.params.id, req.body.password);
      if (result.statusCode >= 400) {
        return sendFailure(res, result.statusCode, result.message, result.errors || null);
      }
      return sendResponse(res, result.statusCode, result.message, result.data);
    } catch (error) {
      console.error("Error updating user password:", error);
      return sendFailure(
        res,
        STATUS_CODES.INTERNAL_SERVER_ERROR,
        "Internal server error",
        null,
        error,
      );
    }
  };

  const getUser = async (req, res) => {
    try {
      const user = await service.userById(req.params.id);
      if (user.statusCode) {
        return sendFailure(res, user.statusCode, user.message, user.errors || null);
      }
      return sendResponse(res, STATUS_CODES.OK, "User retrieved successfully", toUserDTO(user));
    } catch (error) {
      console.error("Error retrieving user:", error);
      return sendFailure(
        res,
        STATUS_CODES.INTERNAL_SERVER_ERROR,
        "Internal server error",
        null,
        error,
      );
    }
  };

  return { RegisterUser, LoginUser, LogoutUser, RefreshToken, GetCurrentUser, ListUsers, getUser, ChangeName, ChangePassword };
};

export default AuthController;
