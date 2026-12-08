// exports.add = (a, b) => {
//     return a + b;
// };
// module.exports.subtract = (a, b) => {
//     return a - b;
// };

// // module.exports = {
// //     add,
// //     subtract,
// // }; 

const EventEmitter = require("node:events");

const emitter = new EventEmitter();

emitter.on("order-pizza", (size, toppings) => {
    console.log(`Order recieved! Baking a ${size} pizza with ${toppings}`);
});

emitter.on("order-pizza", (size) => {
    if(size === "large"){
        console.log(`Serving complimentory drink`);
    };
});

console.log("Do work before event occurs in the system");
emitter.emit("order-pizza", "large", "mushrooms")