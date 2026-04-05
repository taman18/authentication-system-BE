const bcrypt = require("bcrypt");
const ApiError = require("./apiError");

const saltRounds = parseInt(process.env.PASSWORD_SALT) || 10;

const hashPassword = async (password) => {
  if (!password) return;
  try {
    const hashedPassword = await bcrypt.hashSync(password, saltRounds);
    return hashedPassword;
  } catch (error) {
    throw new ApiError('Error while hashing the password', 400)
  }
};

const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

module.exports = { hashPassword, comparePassword };
