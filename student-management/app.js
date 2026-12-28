const readline = require("readline/promises");
const { stdin, stdout } = require("process");
const { MENU } = require("./constants");

const {
    handleAddStudent,
    handleViewStudents,
    handleSearchStudent,
    handleUpdateStudent,
    handleDeleteStudent
} = require("./studentHandlers");

const displaySystemInfo = require("./systemInfo");

// Create terminal input interface
const rl = readline.createInterface({
    input: stdin,
    output: stdout
});

async function startApplication() {
    console.log("Welcome to Student Management System!");

    displaySystemInfo();

    let running = true;

    while (running) {
        console.log(MENU);

        const choice = (await rl.question("")).trim();

        switch (choice) {
            case "1":
                await handleAddStudent(rl);
                break;

            case "2":
                handleViewStudents();
                break;

            case "3":
                await handleSearchStudent(rl);
                break;

            case "4":
                await handleUpdateStudent(rl);
                break;

            case "5":
                await handleDeleteStudent(rl);
                break;

            case "6":
                console.log("Exiting Student Management System.");
                running = false;
                break;

            default:
                console.log("Invalid choice. Please enter a number from 1 to 6.");
        }
    }

    rl.close();
}

// Starting application
startApplication().catch((error) => {
    console.log("Application error:", error.message);
    rl.close();
});
