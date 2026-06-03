const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUserById } = require('../services/users');
const { getApplicationsByUserId } = require('../services/applications');
const { getAllBookmarksByUser } = require('../services/bookmarks');

router.get('/', auth, async (req, res, next) => {
  try {
    const user = await getUserById(req.user.id);
    res.json({ status: 'success', data: { user } });
  } catch (err) { next(err); }
});

router.get('/applications', auth, async (req, res, next) => {
  try {
    const applications = await getApplicationsByUserId(req.user.id);
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
});

router.get('/bookmarks', auth, async (req, res, next) => {
  try {
    const bookmarks = await getAllBookmarksByUser(req.user.id);
    res.json({ status: 'success', data: { bookmarks } });
  } catch (err) { next(err); }
});

module.exports = router;
