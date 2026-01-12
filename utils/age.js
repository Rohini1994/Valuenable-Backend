// utils/age.js
exports.calculateAge = (dob, policyDate) => {
  const birth = new Date(dob);
  const today = new Date(policyDate);

  let age = today.getFullYear() - birth.getFullYear();
  if (
    today <
    new Date(today.getFullYear(), birth.getMonth(), birth.getDate())
  ) {
    age--;
  }
  return age;
};
