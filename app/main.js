const fs = require("fs");
const {countSafeLines} = require("./utils");

const report = fs.readFileSync("./input.txt", {
    encoding: "utf8"
});

console.log(countSafeLines(report));