const { v4: uuidv4 } = require('uuid');
const pool = require('../pool');
const { NotFoundError } = require('../exceptions');

const createCategory = async ({ name }) => {
  const id = `category-${uuidv4()}`;
  const { rows } = await pool.query(
    'INSERT INTO categories (id, name) VALUES ($1, $2) RETURNING *',
    [id, name]
  );
  return rows[0];
};

const getAllCategories = async () => {
  const { rows } = await pool.query('SELECT * FROM categories ORDER BY created_at DESC');
  return rows;
};

const getCategoryById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
  if (!rows.length) throw new NotFoundError('Category not found');
  return rows[0];
};

const updateCategory = async (id, { name }) => {
  const { rows } = await pool.query(
    'UPDATE categories SET name = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
    [name, id]
  );
  if (!rows.length) throw new NotFoundError('Category not found');
  return rows[0];
};

const deleteCategory = async (id) => {
  const { rows } = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING id', [id]);
  if (!rows.length) throw new NotFoundError('Category not found');
  return rows[0];
};

module.exports = { createCategory, getAllCategories, getCategoryById, updateCategory, deleteCategory };
