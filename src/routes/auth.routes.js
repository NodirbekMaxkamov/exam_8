const router = require('express').Router();
const auth = require('../middlewares/auth');
const controller = require('../controllers/auth.controller');

router.post('/register', controller.register);
router.post('/login', controller.login);
router.post('/refresh', controller.refresh);
router.post('/logout', controller.logout);

router.post('/2fa/enable', auth, controller.enable2FA);
router.post('/2fa/verify', auth, controller.verify2FA);

module.exports = router;
