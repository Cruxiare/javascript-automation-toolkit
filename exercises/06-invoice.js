"use strict";
const discountRate = 0.1;
const items = [
    { name: "Fuse set", price: 150, quantity: 2 },
    { name: "Cable", price: 450, quantity: 1 },
    { name: "Battery", price: 100, quantity: 3 },
];
function getSubtotal(list) {
    return list.reduce((acc, item) => acc + (item.price * item.quantity), 0);
}
function getDiscount(subtotal, rate) {
    if (subtotal >= 1000) {
        return subtotal * rate;
    }
    return 0;
}
console.log("Items as listed:");
for (const item of items) {
    console.log(`${item.name} - Price: ${item.price}, Quantity: ${item.quantity}, Subtotal: ${item.price * item.quantity}`);
}
console.log(`Subtotal: ${getSubtotal(items)}`);
console.log(`Discount: ${getDiscount(getSubtotal(items), discountRate)}`);
console.log(`Total: ${getSubtotal(items) - getDiscount(getSubtotal(items), discountRate)}`);

console.log("\nCable price updated to 400:");
items[1].price = 400;
console.log(`Subtotal: ${getSubtotal(items)}`);
console.log(`Discount: ${getDiscount(getSubtotal(items), discountRate)}`);
console.log(`Total: ${getSubtotal(items) - getDiscount(getSubtotal(items), discountRate)}`);

console.log("\nBattery quantity updated to 2 and Cable price updated to 450:");
items[2].quantity = 2;
items[1].price = 450;
console.log(`Subtotal: ${getSubtotal(items)}`);
console.log(`Discount: ${getDiscount(getSubtotal(items), discountRate)}`);
console.log(`Total: ${getSubtotal(items) - getDiscount(getSubtotal(items), discountRate)}`);