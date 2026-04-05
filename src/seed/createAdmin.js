const logger = require("../logger/logger");
const User = require("../models/user.model");
const { hashPassword } = require("../utils/hashPassword");

const createAdminIfNotExists = async () => {
  const adminUserName = process.env.ADMIN_USERNAME;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminEmail = process.env.ADMIN_EMAIL;
  const isAdminExist = await User.findOne({ userName: adminUserName });
  if (!isAdminExist) {
    const adminInfo = {
      userName: adminUserName,
      password: hashPassword(adminPassword),
      email: adminEmail,
      role: "admin",
    };
    await User.create(adminInfo);
    // console.log('Admin created successfully');
    logger.info('Admin created successfully')
    return;
  }
  // console.log('Admin already exist in the DB')
  logger.info('Admin already exist in the DB')
};

module.exports = createAdminIfNotExists;
