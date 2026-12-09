const fs = require("fs");

const command = process.argv[2];
const text = process.argv[3];


let tasks = [];
if (fs.existsSync("tasks.json")) {
    tasks = JSON.parse(fs.readFileSync("tasks.json", "utf-8"));
}

if (command === "add") {
    tasks.push(text);
    fs.writeFileSync("tasks.json", JSON.stringify(tasks));
    console.log("Added!");
}

if (command === "list") {
    tasks.forEach((task, index) =>{
       console.log(`${index + 1}. ${task}`);
    });
}

if (command === "delete") {
    const number = Number(text);

    if (number >= 1 && number <= tasks.length) {
        tasks.splice(number - 1, 1);
        fs.writeFileSync("tasks.json", JSON.stringify(tasks));
        console.log("Deleted!");
    } else {
        console.log("Invalid task number.");
    }
}

if (command === "clear") {
    tasks = [];
    fs.writeFileSync("tasks.json", JSON.stringify(tasks));
    console.log("Cleared!");
}