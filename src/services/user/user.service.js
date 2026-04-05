const {
  createAccessToken,
  createRefreshToken,
} = require("../../utils/generateTokens");

const regenerateRefreshAndAccessTokenService = (payload) => {
  const accessToken = createAccessToken(
    payload,
    process.env.ACCESS_TOKEN_EXPIRY,
    process.env.ACCESS_TOKEN_KEY,
  );
  const refreshToken = createRefreshToken(
    payload,
    process.env.REFRESH_TOKEN_EXPIRY,
    process.env.REFRESH_TOKEN_KEY,
  );
  return {
    accessToken,
    refreshToken,
  };
};

module.exports = { regenerateRefreshAndAccessTokenService };
