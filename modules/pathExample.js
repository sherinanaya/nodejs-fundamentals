const path = require("path");

// Current dir and file
console.log("Current Directory:", __dirname);
console.log("Current File:", __filename);
console.log("---------------------------------------------------------------------------");

// Joining different path parts
const filePath = path.join(__dirname, "..", "data", "student.json");
console.log("Joined Path:", filePath);
console.log("---------------------------------------------------------------------------");

// Getting file details
console.log("File Name:", path.basename(filePath));
console.log("File Extension:", path.extname(filePath));
console.log("Directory Name:", path.dirname(filePath));
console.log("---------------------------------------------------------------------------");

