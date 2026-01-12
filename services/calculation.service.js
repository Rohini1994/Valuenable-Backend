// services/calculation.service.js
const { calculateAge } = require('../utils/age');

exports.calculateIllustration = (input) => {
  const age = calculateAge(input.dob, new Date());

  // Validation (example)
  if (age < 18 || age > 60) {
    throw new Error('Age not allowed');
  }

  let yearlyPremium = input.sumAssured * 0.05;

  let table = [];
  for (let year = 1; year <= input.policyTerm; year++) {
    table.push({
      year,
      premiumPaid: yearlyPremium,
      totalPremium: yearlyPremium * year,
      benefit: input.sumAssured + (year * 10000)
    });
  }

  return table;
};
