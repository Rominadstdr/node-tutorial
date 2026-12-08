
const EventEmitter = require("node:events");

class PizzaShop extends EventEmitter{
    constructor(){
        super();
        this.orderNumber = 0;
    }

    order(size, topping){
        this.emit("order", size, topping)
        this.orderNumber++;
    }

    displayOrderNumber(){
        console.log(`Current order number: ${this.orderNumber}`);
    }
}

module.exports = PizzaShop;