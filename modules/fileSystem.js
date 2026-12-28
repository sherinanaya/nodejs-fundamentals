const fs = require("fs");
const path = require("path");

// 1. Creating directory
const dataFolder = path.join(__dirname, "..", "data");

if (!fs.existsSync(dataFolder)) {
    fs.mkdirSync(dataFolder);
}

console.log("Data folder created!");

// 2. Creating and writing student.txt
const studentFile = path.join(dataFolder, "student.txt");

const studentDetails = `
Name: Sherin
Role: SDE Intern
Introduction: I am learning Node.js today.
`;

fs.writeFileSync(studentFile, studentDetails);
console.log("Student file created!");

// 3. Reading student.txt
const fileContent = fs.readFileSync(studentFile, "utf-8");
console.log("\nStudent Details:");
console.log(fileContent);

// 4. Appending information
fs.appendFileSync(studentFile, "\nDepartment: CSE CORE");
console.log("Information appended!");

// 5. Renaming the file
const renamedFile = path.join(dataFolder, "student-renamed.txt");

fs.renameSync(studentFile, renamedFile);
console.log("File renamed!");

// 6. Creating and deleting temporary file
const tempFile = path.join(dataFolder, "temporary.txt");

fs.writeFileSync(tempFile, "Temporary information");
fs.unlinkSync(tempFile);

console.log("Temporary file deleted!");

// 7. Creating JSON file
const jsonFile = path.join(dataFolder, "student.json");

const student = {
    id: 2102,
    name: "Sherin",
    role: "SDE Intern",
    department: "CSE CORE",
    skills: ["JavaScript", "HTML", "CSS"]
};

fs.writeFileSync(jsonFile, JSON.stringify(student, null, 4));

console.log("JSON file created!");

// 8. Reading and parsing JSON
const jsonContent = fs.readFileSync(jsonFile, "utf-8");
const studentObject = JSON.parse(jsonContent);

console.log("\nStudent JSON Details:");
console.log(studentObject);

// 9. Asynchronous file reading
fs.readFile(renamedFile, "utf-8", (error, data) => {

    if (error) {
        console.log("Error:", error.message);
        return;
    }

    console.log("Typed before the file reading:");
    console.log("\nAsynchronous File Reading:");
    console.log(data);
    console.log("Typed after the file reading:");

});

console.log("This executes without waiting!");