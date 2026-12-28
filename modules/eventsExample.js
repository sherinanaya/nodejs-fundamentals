const EventEmitter = require("events");

// 1. Creating an EventEmitter instance
const emitter = new EventEmitter();

// 2. Registering studentJoined event
emitter.on("studentJoined", (studentName) => {
    console.log(`Welcome to the class, ${studentName}!`);
});

// 3. Emitting studentJoined event
console.log("Student joined event:");
emitter.emit("studentJoined", "Sherin");


// 4. Registering assignmentSubmitted event
emitter.on("assignmentSubmitted", (studentName, assignmentName) => {
    console.log(`${studentName} submitted ${assignmentName} successfully!`);
});

// 5. Emitting assignmentSubmitted event
console.log("\nAssignment submitted event:");
emitter.emit("assignmentSubmitted", "Sherin", "Day 22 Assignment");


// 6. Demonstrate on() and once()

console.log("\nDemonstrating on() and once():");

emitter.on("announcement", () => {
    console.log("on(): This message appears every time.");
});

emitter.once("announcement", () => {
    console.log("once(): This message appears only once.");
});

// Emit the same event three times
emitter.emit("announcement");
emitter.emit("announcement");
emitter.emit("announcement");
