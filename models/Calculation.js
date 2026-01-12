const mongoose = require('mongoose');

const CalculationSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  input: Object,
  output: Object
}, { timestamps: true });

module.exports = mongoose.model('Calculation', CalculationSchema);