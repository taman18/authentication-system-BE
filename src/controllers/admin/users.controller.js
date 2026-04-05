const { getAllUsersService } = require("../../services/admin/users.service");
const { sendResponse } = require("../../utils/response");

const getAllUsersController = async (req, res, next) => {
  try {
    const allUsersExceptAdmin = await getAllUsersService();
    sendResponse(res, 200, {
      message: "Users fetched successfully",
      data: allUsersExceptAdmin,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllUsersController };
