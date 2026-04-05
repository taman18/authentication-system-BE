const ApiError = require("../utils/apiError");
const { decodedJwt } = require("../utils/generateTokens");

const fetchTokens = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError("Unauthorized. Token missing.", 401, "UNAUTHORIZED");
    }

    const token = authHeader.split(" ")[1];
    const decodedAccessToken = decodedJwt(token, process.env.ACCESS_TOKEN_KEY);

    req.user = {
      _id: decodedAccessToken._id,
      email: decodedAccessToken.email,
      role: decodedAccessToken.role,
    };
    next();
  } catch (error) {
    if (error instanceof ApiError) return next(error);
    next(new ApiError("Invalid or expired token.", 401, "UNAUTHORIZED"));
  }
};

module.exports = { fetchTokens };
