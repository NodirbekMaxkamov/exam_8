const jwt = require('jsonwebtoken');
const { RefreshToken } = require('../models');
const { v4: uuidv4 } = require('uuid');

module.exports = {
  generateAccessToken(user) {
    return jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRY || '15m' }
    );
  },

  async generateRefreshToken(user) {
    const token = uuidv4() + '.' + uuidv4();
    const expiresAt = new Date(Date.now() + (process.env.JWT_REFRESH_EXPIRY_SEC * 1000));

    await RefreshToken.create({
      userId: user.id,
      token,
      expiresAt
    });

    return token;
  },

  async revokeRefreshToken(token) {
    await RefreshToken.update(
      { revoked: true },
      { where: { token } }
    );
  }
};
