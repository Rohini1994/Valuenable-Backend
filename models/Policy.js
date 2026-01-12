const mongoose = require('mongoose');

const PolicySchema = new mongoose.Schema({
  policyType: String,
  sumAssured: Number,
  premiumFrequency: String,
  policyTerm: Number,
  premiumTerm: Number,
  riders: Array,
  version: String
});

module.exports = mongoose.model('Policy', PolicySchema);