const Calculation = require('../models/Calculation');
const { calculateIllustration } = require('../services/calculation.service');

exports.calculate = async (req, res) => {
  const result = calculateIllustration(req.body);

  await Calculation.create({
    input: req.body,
    output: result
  });

  res.json(result);
};

