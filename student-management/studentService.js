const fs = require("fs");
const { DATA_FILE } = require("./constants");
const studentEmitter = require("./studentEvents");

// JSON file creation and validation
function ensureFileExists() {
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, "[]", "utf-8");
    }
}

// Reading all students
function getAllStudents() {
    ensureFileExists();

    const data = fs.readFileSync(DATA_FILE, "utf-8");
    const students = JSON.parse(data);

    if (!Array.isArray(students)) {
        throw new Error("Invalid student data format.");
    }

    return students;
}

// Saving students
function saveStudents(students) {
    fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(students, null, 4),
        "utf-8"
    );
}

// 1. Add a student
function addStudent(student) {
    const students = getAllStudents();

    const existingStudent = students.find(
        (s) => s.id === student.id
    );

    if (existingStudent) {
        throw new Error("Student ID already exists.");
    }

    students.push(student);
    saveStudents(students);

    studentEmitter.emit("studentAdded", student);
}

// 2. View all students
function viewStudents() {
    return getAllStudents();
}

// 3. Search for a student using ID
function searchStudent(id) {
    const students = getAllStudents();

    return students.find((s) => s.id === id) || null;
}

// 4. Update student information
function updateStudent(id, updatedDetails) {
    const students = getAllStudents();

    const index = students.findIndex(
        (s) => s.id === id
    );

    if (index === -1) {
        return false;
    }

    students[index] = {
        ...students[index],
        ...updatedDetails
    };

    saveStudents(students);
    return true;
}

// 5. Delete a student
function deleteStudent(id) {
    const students = getAllStudents();

    const index = students.findIndex(
        (s) => s.id === id
    );

    if (index === -1) {
        return false;
    }

    const deletedStudent = students[index];

    students.splice(index, 1);
    saveStudents(students);

    studentEmitter.emit("studentDeleted", deletedStudent);

    return true;
}

// Export all functions
module.exports = {
    addStudent,
    viewStudents,
    searchStudent,
    updateStudent,
    deleteStudent
};
