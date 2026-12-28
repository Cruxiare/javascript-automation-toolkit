"use strict";

function getHoursLeft(hrsUsed, serviceInterval) {
  const hoursLeft = serviceInterval - hrsUsed;
  return hoursLeft;
}

function getStatus(tool, hrsUsed, serviceInterval) {
  const hoursLeft = getHoursLeft(hrsUsed, serviceInterval);
  if (hoursLeft === 0) {
    return `${tool} is due for service now.`;
  } else if (hoursLeft < 0) {
    return `${tool} is ${Math.abs(hoursLeft)} hours overdue for service.`;
  } else {
    return `${tool} has ${hoursLeft} hours left before service.`;
  }
}
console.log(getStatus("Multimeter", 10, 10));
console.log(getStatus("Oscilloscope", 5, 10));
console.log(getStatus("Soldering Iron", 15, 10));