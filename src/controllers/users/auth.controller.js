const ApiError = require("../../utils/apiError");
const { hashPassword } = require("../../utils/hashPassword");
const { sendResponse } = require("../../utils/response");
const {
  signUpService,
  logInService,
} = require("../../services/user/auth.service");
const { decodedJwt } = require("../../utils/generateTokens");
const {regenerateRefreshAndAccessTokenService} = require('../../services/user/user.service')

const signUpController = async (req, res, next) => {
  try {
    const userInfo = req.body;
    if (!userInfo.userName || !userInfo.email || !userInfo.password) {
      throw new ApiError(
        "Invalid input. Please provide all required product details.",
        400,
        "VALIDATION_ERROR",
      );
    }
    const hashedPassword = await hashPassword(userInfo.password);
    const payload = {
      userName: userInfo.userName,
      email: userInfo.email,
      password: hashedPassword,
    };
    const newUser = await signUpService(payload);
    sendResponse(res, 201, {
      message: "New user created succesfully",
      data: newUser,
    });
  } catch (error) {
    next(error);
  }
};

const logInController = async (req, res, next) => {
  try {
    const userInfo = req.body;

    if (!userInfo.email || !userInfo.password) {
      throw new ApiError(
        "Invalid input. Please provide email and password.",
        400,
        "VALIDATION_ERROR",
      );
    }

    const user = await logInService(userInfo);

    sendResponse(res, 200, {
      message: "User logged in successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const regenerateRefreshAndAccessTokenController = async (req, res, next) => {
  try {
    const refreshToken = req?.body?.refreshToken;
    const decodedRefreshToken = decodedJwt(refreshToken, process.env.REFRESH_TOKEN_KEY);
    const user = {
      _id: decodedRefreshToken?._id,
      email: decodedRefreshToken?.email,
      role: decodedRefreshToken?.role
    }
    const { accessToken, refreshToken: newRefreshToken } =
      await regenerateRefreshAndAccessTokenService(user);
    sendResponse(res, 200, {
      message: "Access and Refresh token updated successfully",
      data: {
        accessToken,
        newRefreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  signUpController,
  logInController,
  regenerateRefreshAndAccessTokenController,
};
