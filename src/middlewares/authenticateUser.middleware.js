const User = require("../models/user.model");
const ApiError = require("../utils/apiError");

const authenticateUser = async (req, res, next) => {
  const { _id } = req.user;
  const isUserExist = await User.findById(_id).lean();
  if (!isUserExist) {
    throw new ApiError("User not found", 404);
  }
  next();
};

module.exports = { authenticateUser };
