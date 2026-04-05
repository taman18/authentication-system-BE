const User = require("../../models/user.model");

const getAllUsersService = async () => {
  const allUsersExceptAdmin = await User.find(
    {
      role: {
        $ne: "admin",
      },
    },
    { password: 0, __v: 0 },
  ).lean();
  return allUsersExceptAdmin;
};

module.exports = { getAllUsersService };
