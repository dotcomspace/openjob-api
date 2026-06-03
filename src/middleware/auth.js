const jwt = require('jsonwebtoken');
const { AuthenticationError } = require('../exceptions');

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthenticationError('Missing or invalid authorization header');
    }
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'AuthenticationError') return next(error);
    next(new AuthenticationError('Invalid or expired token'));
  }
};

module.exports = authMiddleware;
