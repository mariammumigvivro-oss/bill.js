// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const share = (bill - leftover) / friends;
// Check if the number of friends is even
const isEven = friends % 2 === 0;

// Check if the wallet has enough money AND the bill is greater than zero
const canPay = wallet >= share && bill > 0;

// Check what happens when converting invalid text
const invalidNumber = Number("ten");

// Print everything
console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Leftover:", leftover);
console.log("Each friend's share:", share);
console.log("Is the number of friends even?", isEven);
console.log("Can pay?", canPay);
console.log('Number("ten"):', invalidNumber);

