const ApiError = require("../utils/apiError");

const authorizeAdmin = (req, res, next) => {
  const { role } = req.user;
  if (role !== "admin") {
    throw new ApiError("Unauthorized request", 403, "UNAUTH_REQUEST", {});
  }
  next();
};

module.exports = { authorizeAdmin };
