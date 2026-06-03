const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const pool = require('../pool');
const { getUserByEmail } = require('./users');
const { AuthenticationError } = require('../exceptions');

const login = async ({ email, password }) => {
  const user = await getUserByEmail(email);
  if (!user) throw new AuthenticationError('Invalid email or password');

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new AuthenticationError('Invalid email or password');

  const accessToken = jwt.sign({ id: user.id, email: user.email }, process.env.ACCESS_TOKEN_KEY, { expiresIn: '3h' });
  const refreshToken = jwt.sign({ id: user.id, email: user.email }, process.env.REFRESH_TOKEN_KEY);

  await pool.query('INSERT INTO authentications (token) VALUES ($1)', [refreshToken]);

  return { accessToken, refreshToken };
};

const refreshToken = async ({ refreshToken: token }) => {
  const { rows } = await pool.query('SELECT token FROM authentications WHERE token=$1', [token]);
  if (!rows.length) throw new AuthenticationError('Invalid refresh token');

  let payload;
  try {
    payload = jwt.verify(token, process.env.REFRESH_TOKEN_KEY);
  } catch {
    throw new AuthenticationError('Invalid refresh token');
  }

  const accessToken = jwt.sign({ id: payload.id, email: payload.email }, process.env.ACCESS_TOKEN_KEY, { expiresIn: '3h' });
  return { accessToken };
};

const logout = async ({ refreshToken: token }) => {
  const { rows } = await pool.query('DELETE FROM authentications WHERE token=$1 RETURNING token', [token]);
  if (!rows.length) throw new AuthenticationError('Invalid refresh token');
};

module.exports = { login, refreshToken, logout };
