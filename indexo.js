// console.log("Hello from index.js");

// const add = require('./add');

// const sum = add(1, 2);
// const sum2 = add(5, 4);

// console.log(sum);
// console.log(sum2);

// require('./superman');
// require('./batman');

// const superHero = require('./super-hero');
// console.log(superHero.getName());
// superHero.setName("Superman");
// console.log(superHero.getName());

// const newSuperHero = require('./super-hero');
// console.log(newSuperHero.getName());

// const SuperHero = require('./super-hero');

// const batman = new SuperHero("Batman");
// console.log(batman.getName());
// batman.setName("Bruce Wayne");
// console.log(batman.getName());

// const superman = new SuperHero("Superman");
// console.log(superman.getName());
// superman.setName("Clarck Kent");
// console.log(superman.getName());

// const math = require('./math');

// const { add, subtract } = math;

// console.log(add(6, 4));
// console.log(subtract(6, 4));

// const data = require("./data.json");

// console.log(data);
// console.log(data.name);


// const path = require("node:path");

// console.log(__filename);
// console.log(__dirname);

// console.log(path.basename(__filename));
// console.log(path.basename(__dirname));

// console.log(path.extname(__filename));
// console.log(path.extname(__dirname));

// console.log(path.parse(__filename));

// console.log(path.format(path.parse(__filename)));

// console.log(path.isAbsolute(__filename));
// console.log(path.isAbsolute("./data.json"));

// console.log(path.join("folder1", "folder2", "index.html"));
// console.log(path.join("/folder1", "folder2", "index.html"));
// console.log(path.join("/folder1", "//folder2", "index.html"));
// console.log(path.join("/folder1", "//folder2", "../index.html"));
// console.log(path.join(__dirname, "data.json"));

// console.log(path.resolve("folder1", "folder2", "index.html"));
// console.log(path.resolve("/folder1", "folder2", "index.html"));
// console.log(path.resolve("/folder1", "//folder2", "index.html"));
// console.log(path.resolve("/folder1", "//folder2", "../index.html"));
// console.log(path.resolve(__dirname, "data.json"));

// function greet(name) {
//     console.log(`Hello ${name}`);
// }
// function highOrderFunction(callback) {
//     const name = "Romina";
//     callback(name);
// }

// highOrderFunction(greet);


// const EventEmitter = require("node:events");

// const emitter = new EventEmitter();

// emitter.on("orderCreated", (orderId) => {
//     console.log(`Logging order ${orderId}`);
// });
// emitter.on("orderCreated", (orderId) => {
//     console.log(`Notifying admin about order ${orderId}`);
// });
// emitter.on("orderCreated", (orderId) => {
//     console.log(`Updating sales statistics for order ${orderId}`);
// });

// console.log("Order created.")

// emitter.emit("orderCreated", 101);

// const EventEmitter = require("node:events");

// const emitter = new EventEmitter();

// emitter.on("order-pizza", (size, toppings) => {
//     console.log(`Order recieved! Baking a ${size} pizza with ${toppings}`);
// });

// emitter.on("order-pizza", (size) => {
//     if (size === "large") {
//         console.log("Serving complimentory drink");
//     }
// });
// console.log("Do work before event occurs in the system");
// emitter.emit("order-pizza", "large", "mushrooms");

// const PizzaShop = require("./pizza-shop");
// const DrinkMachine = require("./drink-machine");

// const pizzaShop = new PizzaShop;
// const drinkMachine = new DrinkMachine;

// pizzaShop.on("order", (size, topping) => {
//     console.log(`Order recieved! Baking a ${size} pizza with ${topping}.`);
//     drinkMachine.serveDrink(size);
// });

// pizzaShop.order("large", "mushrooms");
// pizzaShop.displayOrderNumber();

// const buffer = new Buffer.from("Vishwas");

// buffer.write("Codevolution");

// console.log(buffer.toJSON());
// console.log(buffer);
// console.log(buffer.toString());


// const fs = require("node:fs");

// console.log('First');
// const fileContents = fs.readFileSync("./file.txt", "utf-8");
// console.log(fileContents);
// console.log('second');
// fs.readFile("./file.txt", "utf-8", (error, data) => {
//     if(error){
//         console.log(error);
//     }
//     else{
//         console.log(data);
//     }
// })
// console.log('third');

// fs.writeFileSync("./greet.txt", "Hello World!");

// fs.writeFile("./greet.txt", "Hello mac!", { flag: "a" }, (error) => {
//     if(error){
//         console.log(error);
//     }
//     else{
//         console.log("File written")
//     }
// })

// const fs = require("node:fs/promises");

// fs.readFile("file.txt", "utf-8")
// .then(data => console.log(data))
// .catch(error => console.log(error));

// const fs = require("node:fs/promises");

// async function readFile() {
//     try{
//         const data = await fs.readFile("file.txt", "utf-8");
//         console.log(data);
//     } catch(err){
//         console.log(err);
//     }
// }
// readFile();

// const fs = require("node:fs");

// const readableStream = fs.createReadStream("./file.txt", {
//     encoding: "utf-8",
// });

// const writeableStream = fs.createWriteStream("./file2.txt");

// readableStream.on("data", (chunk) => {
//     console.log(chunk)
//     writeableStream.write(chunk);
// });

// const fs = require("node:fs");
// const zlib = require("node:zlib");

// const gzip = zlib.createGzip();

// const readableStream = fs.createReadStream("./file.txt", {
//     encoding: "utf-8",
// });

// readableStream.pipe(gzip).pipe(fs.WriteStream("./file2.txt.gz"));

// const writeableStream = fs.createWriteStream("./file2.txt");

// readableStream.pipe(writeableStream);

// const http = require("node:http");
// const fs = require("node:fs");

// const server = http.createServer((req, res) => {
//     // const superHero = {
//     //     firstName: "Bruce",
//     //     lasrName: "Wayne",
//     // };

//     //res.writeHead(200, { "Content-Type": "application/json" });
//     res.writeHead(200, { "Content-Type": "text/html" });
//    fs.createReadStream("./index.html").pipe(res);
//     const html = fs.readFileSync("./index.html", "utf-8");
//     res.end(html);
// });

// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });

// const http = require("node:http");
// const fs = require("node:fs");

// const server = http.createServer((rea, res) => {

//     const name = "Vishwas";
//     res.writeHead(200, { "Content-Type": "text/html" });
//     let html = fs.readFileSync("./index.html", "utf-8");
//     html = html.replace("{{name}}", name);
//     res.end(html); 
// });


// const http = require("node:http");
// const fs = require("node:fs");

// const server = http.createServer((req, res) => {

//     if(req.url === "/") {
//         res.writeHead(200, { "Content-Type": "text/plain" });
//         res.end("Home page");
//     } else if(req.url === "/about") {
//         res.writeHead(200, { "Content-Type": "text/plain" });
//         res.end("About page");
//     } else if(req.url === "/api"){
//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({
//             firstName: "Bruce",
//             lastName: "Wayne"
//         }))
//     } else {
//         res.writeHead(404);
//         res.end("Page not found");
//     }
// });

// server.listen(3000);

