const jwt = require('jsonwebtoken');

const generateToken = (id, role = 'customer') => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'allyshop_fallback_secret_key_change_in_env',
    { expiresIn: '30d' }
  );
};

module.exports = generateToken;
