const speakeasy = require('speakeasy');
const { User, RefreshToken } = require('../models');
const tokenService = require('./token.service');

module.exports = {
  async register(email, password) {
    const existing = await User.findOne({ where: { email } });
    if (existing) throw new Error('Email is already registered');

    const user = await User.create({ email, passwordHash: password });
    return user;
  },

  async login(email, password) {
    const user = await User.findOne({ where: { email } });
    if (!user) throw new Error('Invalid credentials');

    const valid = await user.verifyPassword(password);
    if (!valid) throw new Error('Invalid credentials');

    if (user.isTwoFAEnabled) {
      return { user, require2FA: true };
    }

    const access = tokenService.generateAccessToken(user);
    const refresh = await tokenService.generateRefreshToken(user);

    return { user, access, refresh };
  },

  async enable2FA(user) {
    const secret = speakeasy.generateSecret();
    user.twoFASecret = secret.base32;
    user.isTwoFAEnabled = true;
    await user.save();

    return { secret: secret.otpauth_url, base32: secret.base32 };
  },

  async verify2FA(user, token) {
    const verified = speakeasy.totp.verify({
      secret: user.twoFASecret,
      encoding: 'base32',
      token
    });

    if (!verified) throw new Error('Invalid 2FA code');

    const access = tokenService.generateAccessToken(user);
    const refresh = await tokenService.generateRefreshToken(user);

    return { access, refresh };
  },

  async refreshToken(token) {
    const record = await RefreshToken.findOne({
      where: { token, revoked: false }
    });

    if (!record) throw new Error('Invalid refresh token');

    if (record.expiresAt < new Date()) {
      throw new Error('Refresh token expired');
    }

    const user = await record.getUser();

    const access = tokenService.generateAccessToken(user);
    return { access };
  },

  async logout(token) {
    await tokenService.revokeRefreshToken(token);
  }
};
