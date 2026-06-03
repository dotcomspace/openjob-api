const { v4: uuidv4 } = require('uuid');
const pool = require('../pool');
const { NotFoundError } = require('../exceptions');

const createBookmark = async ({ user_id, job_id }) => {
  const id = `bookmark-${uuidv4()}`;
  const { rows } = await pool.query(
    'INSERT INTO bookmarks (id, user_id, job_id) VALUES ($1,$2,$3) RETURNING *',
    [id, user_id, job_id]
  );
  return rows[0];
};

const getAllBookmarksByUser = async (userId) => {
  const { rows } = await pool.query(
    `SELECT b.*, j.title AS job_title, j.job_type, c.name AS company_name
     FROM bookmarks b
     JOIN jobs j ON b.job_id = j.id
     JOIN companies c ON j.company_id = c.id
     WHERE b.user_id = $1 ORDER BY b.created_at DESC`,
    [userId]
  );
  return rows;
};

const getBookmarkById = async (id) => {
  const { rows } = await pool.query(
    `SELECT b.*, j.title AS job_title
     FROM bookmarks b
     JOIN jobs j ON b.job_id = j.id
     WHERE b.id = $1`,
    [id]
  );
  if (!rows.length) throw new NotFoundError('Bookmark not found');
  return rows[0];
};

const deleteBookmarkByUserAndJob = async (userId, jobId) => {
  const { rows } = await pool.query(
    'DELETE FROM bookmarks WHERE user_id=$1 AND job_id=$2 RETURNING id',
    [userId, jobId]
  );
  if (!rows.length) throw new NotFoundError('Bookmark not found');
  return rows[0];
};

module.exports = { createBookmark, getAllBookmarksByUser, getBookmarkById, deleteBookmarkByUserAndJob };
