const calculateInterest = (require("./interest"));

test("calculates interest correctly", () => {
  expect(calculateInterest(1000, 0.05, 3)).toBe(150);
});