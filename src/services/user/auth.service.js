const User = require("../../models/user.model");
const ApiError = require("../../utils/apiError");
const { createAccessToken, createRefreshToken } = require("../../utils/generateTokens");
const { comparePassword } = require("../../utils/hashPassword");

const signUpService = async (userInfo) => {
  const existingUser = await User.findOne({email: userInfo.email})
  if (existingUser) {
    throw new ApiError("Email already exists", 400, "USER_EXIST");
  }

  const newUser = await User.create(userInfo);

  return newUser;
};

const logInService = async (userInfo) => {
  const user = await User.findOne({ email: userInfo.email }).select("+password").lean();

  if (!user) {
    throw new ApiError(
      "User not registered, Signup first",
      404,
      "USER_NOT_FOUND"
    );
  }

  const isPasswordCorrect = await comparePassword(
    userInfo.password,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new ApiError("Incorrect password", 400, "INCORRECT_CREDS");
  }

  const payload = {
    email: user.email,
    _id: user._id,
    role: user.role
  };

  const accessToken = createAccessToken(
    payload,
    process.env.ACCESS_TOKEN_EXPIRY,
    process.env.ACCESS_TOKEN_KEY
  );

  const refreshToken = createRefreshToken(
    payload,
    process.env.REFRESH_TOKEN_EXPIRY,
    process.env.REFRESH_TOKEN_KEY
  );

  delete user.password;
  delete user.__v;

  return {
    ...user,
    accessToken,
    refreshToken
  };
};

module.exports = { signUpService, logInService };
