const { ClientError } = require('../exceptions');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  if (err instanceof ClientError) {
    return res.status(err.statusCode).json({
      status: 'failed',
      message: err.message,
    });
  }

  // PostgreSQL errors
  if (err.code === '23505') {
    return res.status(400).json({ status: 'failed', message: 'Data already exists (duplicate)' });
  }
  if (err.code === '23503') {
    return res.status(400).json({ status: 'failed', message: 'Related data not found (foreign key violation)' });
  }
  if (err.code === '42P01') {
    return res.status(500).json({ status: 'error', message: 'Table not found. Please run: npm run migrate' });
  }

  console.error('Unhandled error:', err);
  return res.status(500).json({
    status: 'error',
    message: err.message || 'Internal server error',
  });
};

module.exports = errorHandler;
