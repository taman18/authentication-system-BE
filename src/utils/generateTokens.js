const jwt = require("jsonwebtoken");

const createAccessToken = (data, expiry = "1d", privateKey) => {
  return jwt.sign(data, privateKey, { expiresIn: expiry });
};

const createRefreshToken = (data, expiry = "10d", privateKey) => {
  return jwt.sign(data, privateKey, { expiresIn: expiry });
};

const decodedJwt = (token, privateKey) => {
  return jwt.verify(token, privateKey)
} 

module.exports = { createAccessToken, createRefreshToken, decodedJwt };
