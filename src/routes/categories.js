const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createCategory, getAllCategories, getCategoryById, updateCategory, deleteCategory } = require('../services/categories');
const { validate, categorySchema } = require('../validators');

router.get('/', async (req, res, next) => {
  try {
    const categories = await getAllCategories();
    res.json({ status: 'success', data: { categories } });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const category = await getCategoryById(req.params.id);
    res.json({ status: 'success', data: { category } });
  } catch (err) { next(err); }
});

router.post('/', auth, async (req, res, next) => {
  try {
    validate(categorySchema, req.body);
    const category = await createCategory(req.body);
    res.status(201).json({ status: 'success', data: { id: category.id, ...category } });
  } catch (err) { next(err); }
});

router.put('/:id', auth, async (req, res, next) => {
  try {
    validate(categorySchema, req.body);
    const category = await updateCategory(req.params.id, req.body);
    res.json({ status: 'success', data: { category } });
  } catch (err) { next(err); }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    await deleteCategory(req.params.id);
    res.json({ status: 'success', message: 'Category deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
