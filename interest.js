function calculateInterest(principal, rate, years) {
  let interest = principal * rate * years;

  if (
    typeof principal !== "number" ||
    typeof rate !== "number" ||
    typeof years !== "number"
  ) {
    return "Error, enter valid number";
  }

  return interest;
}

module.exports = calculateInterest;