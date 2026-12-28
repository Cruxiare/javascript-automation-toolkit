"use strict";
const tool = "Multimeter";
const hrsUsed = 10;
const serviceInterval = 10;
const hoursLeft = serviceInterval - hrsUsed;
const isServiceDue = hrsUsed >= serviceInterval;
console.log(`The ${tool} has been used for ${hrsUsed} hours. It needs service after ${serviceInterval} hours. Hours left: ${hoursLeft}. Is service due? ${isServiceDue}.`);