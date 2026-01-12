const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: String,        // encrypted
  dob: String,         // encrypted
  mobile: String,      // encrypted
  email: { type: String, unique: true },
  password: String
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);