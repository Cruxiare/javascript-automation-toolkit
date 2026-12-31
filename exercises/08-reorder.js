
"use strict";

const stockInventory = [
    { part: "Fuse", inStock: 4, minStock: 10, targetStock: 50, price: 15 },
    { part: "Cable", inStock: 20, minStock: 5, targetStock: 30, price: 120 },
    { part: "Battery", inStock: 10, minStock: 10, targetStock: 40, price: 80 },
    { part: "Probe", inStock: 0, minStock: 2, targetStock: 6, price: 350 }
];

function doesPartNeedOrder(part) {
    return part.inStock <= part.minStock;
}

function whatPartsNeedOrder(parts) {
    return parts.filter(doesPartNeedOrder);
}

function createOrders(parts) {
    const partsNeedOrder = whatPartsNeedOrder(parts);

    return partsNeedOrder.map(part => {
        const quantity = part.targetStock - part.inStock;

        return {
            name: part.part,
            quantity: quantity,
            cost: quantity * part.price
        };
    });
}

function calculateTotalOrderCost(orders) {
    return orders.reduce((total, order) => total + order.cost, 0);
}

function mostExpensiveOrder(orders) {
    if (orders.length === 0) {
        return null;
    }

    return orders.reduce((mostExpensive, currentOrder) => {
        return currentOrder.cost > mostExpensive.cost
            ? currentOrder
            : mostExpensive;
    });
}

function printOrders(orders) {
    if (orders.length === 0) {
        console.log("Nothing to reorder");
        return;
    }

    orders.forEach(order => {
        console.log(
            `Part: ${order.name}, Quantity: ${order.quantity}, Cost: $${order.cost.toFixed(2)}`
        );
    });

    const expensiveOrder = mostExpensiveOrder(orders);

    console.log(
        `Most expensive order: ${expensiveOrder.name}, $${expensiveOrder.cost.toFixed(2)}`
    );

    console.log(
        `Total order cost: $${calculateTotalOrderCost(orders).toFixed(2)}\n`
    );
}

console.log("TEST 1");

const orders = createOrders(stockInventory);

console.log(orders);
printOrders(orders);

console.log("TEST 2");

stockInventory[2].inStock = 11;

const updatedOrders = createOrders(stockInventory);
printOrders(updatedOrders);

console.log("TEST 3");

stockInventory[2].inStock = 10;
stockInventory[1].inStock = 5;

const finalOrders = createOrders(stockInventory);
printOrders(finalOrders);

console.log("TEST 4");

const emptyInventory = [];
const emptyOrders = createOrders(emptyInventory);

printOrders(emptyOrders);
