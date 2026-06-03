const { v4: uuidv4 } = require('uuid');
const pool = require('../pool');
const { NotFoundError } = require('../exceptions');

const createApplication = async ({ user_id, job_id, status }) => {
  const id = `application-${uuidv4()}`;
  const { rows } = await pool.query(
    'INSERT INTO applications (id, user_id, job_id, status) VALUES ($1,$2,$3,$4) RETURNING *',
    [id, user_id, job_id, status || 'pending']
  );
  return rows[0];
};

const getAllApplications = async () => {
  const { rows } = await pool.query(
    `SELECT a.*, u.name AS user_name, u.email AS user_email, j.title AS job_title
     FROM applications a
     JOIN users u ON a.user_id = u.id
     JOIN jobs j ON a.job_id = j.id
     ORDER BY a.created_at DESC`
  );
  return rows;
};

const getApplicationById = async (id) => {
  const { rows } = await pool.query(
    `SELECT a.*, u.name AS user_name, u.email AS user_email, j.title AS job_title
     FROM applications a
     JOIN users u ON a.user_id = u.id
     JOIN jobs j ON a.job_id = j.id
     WHERE a.id = $1`,
    [id]
  );
  if (!rows.length) throw new NotFoundError('Application not found');
  return rows[0];
};

const getApplicationsByUserId = async (userId) => {
  const { rows } = await pool.query(
    `SELECT a.*, j.title AS job_title
     FROM applications a
     JOIN jobs j ON a.job_id = j.id
     WHERE a.user_id = $1 ORDER BY a.created_at DESC`,
    [userId]
  );
  return rows;
};

const getApplicationsByJobId = async (jobId) => {
  const { rows } = await pool.query(
    `SELECT a.*, u.name AS user_name, u.email AS user_email
     FROM applications a
     JOIN users u ON a.user_id = u.id
     WHERE a.job_id = $1 ORDER BY a.created_at DESC`,
    [jobId]
  );
  return rows;
};

const updateApplication = async (id, { status }) => {
  const { rows } = await pool.query(
    'UPDATE applications SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING *',
    [status, id]
  );
  if (!rows.length) throw new NotFoundError('Application not found');
  return rows[0];
};

const deleteApplication = async (id) => {
  const { rows } = await pool.query('DELETE FROM applications WHERE id=$1 RETURNING id', [id]);
  if (!rows.length) throw new NotFoundError('Application not found');
  return rows[0];
};

module.exports = {
  createApplication, getAllApplications, getApplicationById,
  getApplicationsByUserId, getApplicationsByJobId, updateApplication, deleteApplication,
};
