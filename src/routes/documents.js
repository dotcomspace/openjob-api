const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const { createDocument, getAllDocuments, getDocumentById, deleteDocument } = require('../services/documents');

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.get('/', async (req, res, next) => {
  try {
    const documents = await getAllDocuments();
    res.json({ status: 'success', data: { documents } });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const document = await getDocumentById(req.params.id);
    res.json({ status: 'success', data: { document } });
  } catch (err) { next(err); }
});

router.post('/', auth, upload.single('document'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ status: 'failed', message: 'No file uploaded' });
    }
    const document = await createDocument({
      user_id: req.user.id,
      filename: req.file.originalname,
      original_name: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });
    res.status(201).json({ status: 'success', data: { id: document.id, ...document } });
  } catch (err) { next(err); }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    await deleteDocument(req.params.id);
    res.json({ status: 'success', message: 'Document deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
