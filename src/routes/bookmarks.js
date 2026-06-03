const express = require('express');
const router = express.Router({ mergeParams: true });
const auth = require('../middleware/auth');
const { createBookmark, getAllBookmarksByUser, getBookmarkById, deleteBookmarkByUserAndJob } = require('../services/bookmarks');

// GET /bookmarks - get all bookmarks for logged-in user
router.get('/', auth, async (req, res, next) => {
  try {
    const bookmarks = await getAllBookmarksByUser(req.user.id);
    res.json({ status: 'success', data: { bookmarks } });
  } catch (err) { next(err); }
});

// POST /jobs/:jobId/bookmark
router.post('/', auth, async (req, res, next) => {
  try {
    const bookmark = await createBookmark({ user_id: req.user.id, job_id: req.params.jobId });
    res.status(201).json({ status: 'success', data: { id: bookmark.id, ...bookmark } });
  } catch (err) { next(err); }
});

// GET /jobs/:jobId/bookmark/:id
router.get('/:id', auth, async (req, res, next) => {
  try {
    const bookmark = await getBookmarkById(req.params.id);
    res.json({ status: 'success', data: { bookmark } });
  } catch (err) { next(err); }
});

// DELETE /jobs/:jobId/bookmark
router.delete('/', auth, async (req, res, next) => {
  try {
    await deleteBookmarkByUserAndJob(req.user.id, req.params.jobId);
    res.json({ status: 'success', message: 'Bookmark deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
