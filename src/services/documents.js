const { v4: uuidv4 } = require('uuid');
const pool = require('../pool');
const { NotFoundError } = require('../exceptions');

const createDocument = async ({ user_id, filename, original_name, mimetype, size }) => {
  const id = `document-${uuidv4()}`;
  const { rows } = await pool.query(
    'INSERT INTO documents (id, user_id, filename, original_name, mimetype, size) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
    [id, user_id, filename, original_name, mimetype, size]
  );
  return rows[0];
};

const getAllDocuments = async () => {
  const { rows } = await pool.query('SELECT * FROM documents ORDER BY created_at DESC');
  return rows;
};

const getDocumentById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM documents WHERE id=$1', [id]);
  if (!rows.length) throw new NotFoundError('Document not found');
  return rows[0];
};

const deleteDocument = async (id) => {
  const { rows } = await pool.query('DELETE FROM documents WHERE id=$1 RETURNING id', [id]);
  if (!rows.length) throw new NotFoundError('Document not found');
  return rows[0];
};

module.exports = { createDocument, getAllDocuments, getDocumentById, deleteDocument };
