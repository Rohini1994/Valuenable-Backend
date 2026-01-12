const crypto = require('crypto');
const secret = process.env.SECRET_KEY;

exports.encrypt = (text) => {
  const cipher = crypto.createCipher('aes-256-cbc', secret);
  return cipher.update(text, 'utf8', 'hex') + cipher.final('hex');
};
