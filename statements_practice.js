function calculateInterest(principal, rate, years){
let interest = principal * rate * years
// checks to confirm that the entries are numbers
if(
    typeof principal !== "number" ||
    typeof rate !== "number"||
    typeof years !== "number"
){
    console.log("Error, enter valid number");
    return;
}
//checks if the entries are between 1-100
if ((principal <= 0) || 
(rate < 0 || rate > 100) || (years < 0 || years > 100)){
    console.log("Error, enter valid number between 0 and 100");
    return;
}
return interest;
}
let totalInterest = calculateInterest(1000, 0.05, 3);
console.log("total interest earned:", totalInterest);

module.exports = calculateInterest;