const express = require('express');
const router = express.Router();
const { login, refreshToken, logout } = require('../services/authentications');
const { validate, loginSchema, refreshTokenSchema, deleteTokenSchema } = require('../validators');

router.post('/', async (req, res, next) => {
  try {
    validate(loginSchema, req.body);
    const tokens = await login(req.body);
    res.json({ status: 'success', data: tokens });
  } catch (err) { next(err); }
});

router.put('/', async (req, res, next) => {
  try {
    validate(refreshTokenSchema, req.body);
    const result = await refreshToken(req.body);
    res.json({ status: 'success', data: result });
  } catch (err) { next(err); }
});

router.delete('/', async (req, res, next) => {
  try {
    validate(deleteTokenSchema, req.body);
    await logout(req.body);
    res.json({ status: 'success', message: 'Logged out successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
