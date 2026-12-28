"use strict";
let toolsDue = 0;
const tools = [
    { name: "Multimeter", location: "Toolbox", hoursUsed: 10, serviceInterval: 10 },
    { name: "Oscilloscope", location: "Lab", hoursUsed: 5, serviceInterval: 8 },
    { name: "Soldering Iron", location: "Workbench", hoursUsed: 15, serviceInterval: 12 },
];

function getStatus(tool) {
    if (tool.hoursUsed > tool.serviceInterval) {
        return `${tool.name} at ${tool.location} is past its service interval.`;
    }
    else if (tool.hoursUsed === tool.serviceInterval) {
        return `${tool.name} at ${tool.location} is at its service interval.`;
    }
    else {
        return `${tool.name} at ${tool.location} is within its service interval.`;
    }
}

for (const tool of tools) {
    console.log(getStatus(tool));
    if (tool.hoursUsed >= tool.serviceInterval) {
        toolsDue++;
    }
}

console.log(`Number of tools due for service: ${toolsDue}`);
