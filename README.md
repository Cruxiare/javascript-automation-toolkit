# JavaScript Automation Toolkit

## About
This project is part of my journey into AI automation engineering and agentic AI development. It currently holds eight small JavaScript practice scripts.

## Project Status
In development. Exercises 01 to 08 are written and run. There is no reusable toolkit, package or automated test suite yet.

## Exercises
Each file in the `exercises` folder is a standalone script that uses sample data written in the file.

- `01-variables.js`: stores a tool's details in variables and prints a service-count message.
- `02-data-types.js`: calculates the hours left before a tool's service and whether it is due.
- `03-functions.js`: uses functions to report whether a tool is due, overdue or has hours left.
- `04-arrays.js`: loops through usage hours to count tools, total the hours and count those due for service.
- `05-objects.js`: checks a list of tool objects against their service intervals and counts those due.
- `06-invoice.js`: calculates an invoice's subtotal, 10% discount (from 1,000 up) and total, then recalculates after price and quantity changes.
- `07-tickets.js`: lists open support tickets and flags overdue ones using a time limit for each priority.
- `08-reorder.js`: finds low-stock parts and works out order quantities, costs, the total and the most expensive order.

## Requirements
- [Node.js](https://nodejs.org/) (tested with v24.15.0)

There are no packages to install.

## Running an Exercise
From the project root, run:

```
node exercises/01-variables.js
```

Output:

```
The Multimeter has been serviced 6 times. It was serviced 5 times before the last maintenance. It is currently located in the Toolbox.
```

To run another exercise, change the file name.

## Goals
These are aims for the project, not finished features:

- Understand JavaScript fundamentals.
- Practice writing reusable functions.
- Learn data validation and transformation.
- Build JavaScript utilities that help automate common business tasks, particularly customer data processing.

## Technologies
- JavaScript
- Node.js
- Git
- GitHub

## Author
Cruxiare
