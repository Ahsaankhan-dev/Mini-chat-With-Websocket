import User from "../model/user.model.js";
import UserValidators from "../validations/user.validators.js";
import JwtUtils from "../lib/jwt.js";
import { hashPassword, comparePassword } from "../lib/password.js";
import { toUserDTO } from "../dto/user.dto.js";
import { serviceError, serviceSuccess } from "../lib/http-response.js";

const { ValidateInput, EmailCheck, PasswordCheck, checkid, ValidateName } = UserValidators();
const jwt = JwtUtils();

const userByEmail = async (email) => User.findOne({ email: email.toLowerCase() });

const userById = async (id) => {
  const idError = checkid(id);
  if (idError) return idError;

  const user = await User.findById(id);
  if (!user) return serviceError(404, "User not found.");
  return user;
};

const getUsers = () => User.find({}, { name: 1 }).sort({ name: 1 }).lean();

const createUser = async (name, email, password) => {
  const validationError = ValidateInput(name, email, password);
  if (validationError) return validationError;

  const emailCheck = EmailCheck(email);
  if (emailCheck) return emailCheck;

  const passwordCheck = PasswordCheck(password);
  if (passwordCheck) return passwordCheck;

  if (await userByEmail(email)) {
    return serviceError(409, "User already exists.");
  }

  const hashedPassword = await hashPassword(password);
  const user = await User.create({ name, email, password: hashedPassword });
  const accessToken = jwt.generateAccessToken(user._id);
  const refreshToken = jwt.generateRefreshToken(user._id);

  user.refreshTokens.push(refreshToken);
  await user.save();

  return serviceSuccess(201, "User created successfully.", {
    user: toUserDTO(user),
    accessToken,
    refreshToken,
    expiresIn: "15m",
  });
};

const loginUser = async (email, password) => {
  if (!email || !password) {
    return serviceError(400, "email and password are required.");
  }

  const user = await userByEmail(email);
  if (!user) return serviceError(404, "User not found.");

  if (!(await comparePassword(password, user.password))) {
    return serviceError(401, "Invalid password.");
  }

  const accessToken = jwt.generateAccessToken(user._id);
  const refreshToken = jwt.generateRefreshToken(user._id);
  user.refreshTokens.push(refreshToken);
  await user.save();

  return serviceSuccess(200, "User logged in successfully.", {
    user: toUserDTO(user),
    accessToken,
    refreshToken,
    expiresIn: "15m",
  });
};

const logoutUser = async (userId, refreshToken) => {
  const user = await User.findById(userId);
  if (!user) return serviceError(404, "User not found.");

  user.refreshTokens = user.refreshTokens.filter((token) => token !== refreshToken);
  await user.save();

  return serviceSuccess(200, "User logged out successfully.");
};

const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    return serviceError(400, "Refresh token is required.");
  }

  try {
    const decoded = jwt.verifyToken(refreshToken, "refresh");
    const user = await User.findById(decoded.userId);

    if (!user) return serviceError(404, "User not found.");
    if (!user.refreshTokens.includes(refreshToken)) {
      return serviceError(401, "Invalid refresh token.");
    }

    const newAccessToken = jwt.generateAccessToken(user._id);
    return serviceSuccess(200, "Access token refreshed successfully.", {
      accessToken: newAccessToken,
      expiresIn: "15m",
    });
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return serviceError(401, "Refresh token expired. Please login again.");
    }
    if (error.name === "JsonWebTokenError") {
      return serviceError(401, "Invalid refresh token.");
    }
    return serviceError(500, "Internal server error", error.message);
  }
};

const changeName = async (id, name) => {
  const idError = checkid(id);
  if (idError) return idError;

  const nameError = ValidateName(name);
  if (nameError) return nameError;

  const user = await userById(id);
  if (user.statusCode) return user;

  user.name = name;
  await user.save();
  return serviceSuccess(200, "User name updated successfully", toUserDTO(user));
};

const changePassword = async (id, password) => {
  const idError = checkid(id);
  if (idError) return idError;

  const user = await userById(id);
  if (user.statusCode) return user;

  const passwordCheck = PasswordCheck(password);
  if (passwordCheck) return passwordCheck;

  user.password = await hashPassword(password);
  await user.save();
  return serviceSuccess(200, "User password updated successfully", toUserDTO(user));
};

const UserService = () => ({
  createUser,
  loginUser,
  userByEmail,
  userById,
  getUsers,
  logoutUser,
  refreshAccessToken,
  changeName,
  changePassword,
});

export default UserService;
