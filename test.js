const upperCase = require("upper-case").upperCase;


function greet(name) {
    console.log(upperCase(`Hello ${name}, welcome to Codevolution`));
}

greet("Romina");
module.exports = greet;