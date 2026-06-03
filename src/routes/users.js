const express = require('express');
const router = express.Router();
const { createUser, getUserById } = require('../services/users');
const { validate, userSchema } = require('../validators');

router.post('/', async (req, res, next) => {
  try {
    validate(userSchema, req.body);
    const user = await createUser(req.body);
    res.status(201).json({ status: 'success', data: { id: user.id, ...user } });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);
    res.json({ status: 'success', data: { user } });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
