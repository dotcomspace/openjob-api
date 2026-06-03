const { v4: uuidv4 } = require('uuid');
const pool = require('../pool');
const { NotFoundError } = require('../exceptions');

const createJob = async ({ company_id, category_id, title, description, job_type, experience_level, salary_min, salary_max, location }) => {
  const id = `job-${uuidv4()}`;
  const { rows } = await pool.query(
    `INSERT INTO jobs (id, company_id, category_id, title, description, job_type, experience_level, salary_min, salary_max, location)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
    [id, company_id, category_id, title, description || null, job_type || null, experience_level || null, salary_min || null, salary_max || null, location || null]
  );
  return rows[0];
};

const getAllJobs = async ({ title, 'company-name': companyName } = {}) => {
  let query = `
    SELECT j.*, c.name AS company_name, c.location AS company_location, cat.name AS category_name
    FROM jobs j
    JOIN companies c ON j.company_id = c.id
    JOIN categories cat ON j.category_id = cat.id
    WHERE 1=1
  `;
  const params = [];
  if (title) {
    params.push(`%${title}%`);
    query += ` AND j.title ILIKE $${params.length}`;
  }
  if (companyName) {
    params.push(`%${companyName}%`);
    query += ` AND c.name ILIKE $${params.length}`;
  }
  query += ' ORDER BY j.created_at DESC';
  const { rows } = await pool.query(query, params);
  return rows;
};

const getJobById = async (id) => {
  const { rows } = await pool.query(
    `SELECT j.*, c.name AS company_name, c.location AS company_location, cat.name AS category_name
     FROM jobs j
     JOIN companies c ON j.company_id = c.id
     JOIN categories cat ON j.category_id = cat.id
     WHERE j.id = $1`,
    [id]
  );
  if (!rows.length) throw new NotFoundError('Job not found');
  return rows[0];
};

const getJobsByCompanyId = async (companyId) => {
  const { rows } = await pool.query(
    `SELECT j.*, c.name AS company_name, cat.name AS category_name
     FROM jobs j
     JOIN companies c ON j.company_id = c.id
     JOIN categories cat ON j.category_id = cat.id
     WHERE j.company_id = $1 ORDER BY j.created_at DESC`,
    [companyId]
  );
  return rows;
};

const getJobsByCategoryId = async (categoryId) => {
  const { rows } = await pool.query(
    `SELECT j.*, c.name AS company_name, cat.name AS category_name
     FROM jobs j
     JOIN companies c ON j.company_id = c.id
     JOIN categories cat ON j.category_id = cat.id
     WHERE j.category_id = $1 ORDER BY j.created_at DESC`,
    [categoryId]
  );
  return rows;
};

const updateJob = async (id, { company_id, category_id, title, description, job_type, experience_level, salary_min, salary_max, location }) => {
  const { rows } = await pool.query(
    `UPDATE jobs SET company_id=$1, category_id=$2, title=$3, description=$4, job_type=$5, experience_level=$6,
     salary_min=$7, salary_max=$8, location=$9, updated_at=NOW() WHERE id=$10 RETURNING *`,
    [company_id, category_id, title, description || null, job_type || null, experience_level || null, salary_min || null, salary_max || null, location || null, id]
  );
  if (!rows.length) throw new NotFoundError('Job not found');
  return rows[0];
};

const deleteJob = async (id) => {
  const { rows } = await pool.query('DELETE FROM jobs WHERE id = $1 RETURNING id', [id]);
  if (!rows.length) throw new NotFoundError('Job not found');
  return rows[0];
};

module.exports = { createJob, getAllJobs, getJobById, getJobsByCompanyId, getJobsByCategoryId, updateJob, deleteJob };
