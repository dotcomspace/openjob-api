const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');
const pool = require('../pool');
const { NotFoundError, ClientError, ValidationError } = require('../exceptions');

const createUser = async ({ name, email, password, role }) => {
  const id = `user-${uuidv4()}`;
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const { rows } = await pool.query(
      'INSERT INTO users (id, name, email, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, role',
      [id, name, email, hashedPassword, role || 'user']
    );
    return rows[0];
  } catch (err) {
    if (err.code === '23505') {
      throw new ValidationError('Email already exists');
    }
    throw err;
  }
};

const getUserById = async (id) => {
  const { rows } = await pool.query(
    'SELECT id, name, email, role, created_at FROM users WHERE id = $1',
    [id]
  );
  if (!rows.length) throw new NotFoundError('User not found');
  return rows[0];
};

const getUserByEmail = async (email) => {
  const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  if (!rows.length) return null;
  return rows[0];
};

module.exports = { createUser, getUserById, getUserByEmail };
