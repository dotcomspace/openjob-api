const { v4: uuidv4 } = require('uuid');
const pool = require('../pool');
const { NotFoundError } = require('../exceptions');

const createCompany = async ({ name, location, description }) => {
  const id = `company-${uuidv4()}`;
  const { rows } = await pool.query(
    'INSERT INTO companies (id, name, location, description) VALUES ($1, $2, $3, $4) RETURNING *',
    [id, name, location, description !== undefined ? description : null]
  );
  return rows[0];
};

const getAllCompanies = async () => {
  const { rows } = await pool.query('SELECT * FROM companies ORDER BY created_at DESC');
  return rows;
};

const getCompanyById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM companies WHERE id = $1', [id]);
  if (!rows.length) throw new NotFoundError('Company not found');
  return rows[0];
};

const updateCompany = async (id, { name, location, description }) => {
  const { rows } = await pool.query(
    'UPDATE companies SET name = $1, location = $2, description = $3, updated_at = NOW() WHERE id = $4 RETURNING *',
    [name, location, description !== undefined ? description : null, id]
  );
  if (!rows.length) throw new NotFoundError('Company not found');
  return rows[0];
};

const deleteCompany = async (id) => {
  const { rows } = await pool.query('DELETE FROM companies WHERE id = $1 RETURNING id', [id]);
  if (!rows.length) throw new NotFoundError('Company not found');
  return rows[0];
};

module.exports = { createCompany, getAllCompanies, getCompanyById, updateCompany, deleteCompany };
