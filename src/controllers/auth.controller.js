const authService = require('../services/auth.service');

module.exports = {
  async register(req, res) {
    try {
      const { email, password } = req.body;
      const user = await authService.register(email, password);

      res.json({ message: 'Registered successfully', user: { id: user.id, email: user.email } });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);

      if (result.require2FA) {
        return res.json({ require2FA: true, message: '2FA required' });
      }

      res.json({
        access: result.access,
        refresh: result.refresh
      });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  async enable2FA(req, res) {
    try {
      const result = await authService.enable2FA(req.user);
      res.json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  async verify2FA(req, res) {
    try {
      const { code } = req.body;
      const result = await authService.verify2FA(req.user, code);
      res.json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  async refresh(req, res) {
    try {
      const { refreshToken } = req.body;
      const result = await authService.refreshToken(refreshToken);
      res.json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  async logout(req, res) {
    try {
      const { refreshToken } = req.body;
      await authService.logout(refreshToken);
      res.json({ message: 'Logged out' });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
};
