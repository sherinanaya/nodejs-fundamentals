
const EventEmitter = require("events");

// Create an EventEmitter instance
const studentEmitter = new EventEmitter();

// Listen for student added event
studentEmitter.on("studentAdded", (student) => {
    console.log(`Event: ${student.name} was added successfully.`);
});

// Listen for student deleted event
studentEmitter.on("studentDeleted", (student) => {
    console.log(`Event: ${student.name} was deleted.`);
});

module.exports = studentEmitter;
