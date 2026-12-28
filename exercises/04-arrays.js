"use strict";
const hoursUsed = [10, 5, 15, 20, 25];
const serviceInterval = 10;
let totalHours = 0;
let toolsDue = 0;

for (const hours of hoursUsed) {
  totalHours += hours;
  if (hours >= serviceInterval) {
    toolsDue++;
  }
}

console.log(`Number of tools: ${hoursUsed.length}`);
console.log(`Total hours: ${totalHours}`);
console.log(`Tools due for service: ${toolsDue}`);
