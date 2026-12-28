
const path = require("path");

const DATA_FILE = path.join(__dirname, "students.json");

const MENU = `
===== STUDENT MANAGEMENT SYSTEM =====

1. Add Student
2. View All Students
3. Search Student by ID
4. Update Student
5. Delete Student
6. Exit

Enter your choice:
`;

module.exports = { DATA_FILE, MENU };
