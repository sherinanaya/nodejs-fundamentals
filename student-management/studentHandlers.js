const {
    addStudent,
    viewStudents,
    searchStudent,
    updateStudent,
    deleteStudent
} = require("./studentService");

// 1. Add a student
async function handleAddStudent(rl) {
    const id = (await rl.question("Enter Student ID: ")).trim();
    const name = (await rl.question("Enter Student Name: ")).trim();
    const course = (await rl.question("Enter Course: ")).trim();

    if (!id || !name || !course) {
        console.log("All fields are required.");
        return;
    }

    try {
        addStudent({ id, name, course });
    } catch (error) {
        console.log("Error:", error.message);
    }
}

// 2. View all students
function handleViewStudents() {
    try {
        const students = viewStudents();

        if (students.length === 0) {
            console.log("No students found.");
            return;
        }

        console.log("\n===== STUDENT LIST =====");
        console.table(students);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

// 3. Search student by ID
async function handleSearchStudent(rl) {
    const id = (await rl.question("Enter Student ID to search: ")).trim();

    if (!id) {
        console.log("Student ID cannot be empty.");
        return;
    }

    try {
        const student = searchStudent(id);

        if (student) {
            console.log("\nStudent Found:");
            console.table([student]);
        } else {
            console.log("Student not found.");
        }

    } catch (error) {
        console.log("Error:", error.message);
    }
}

// 4. Update student
async function handleUpdateStudent(rl) {
    const id = (await rl.question("Enter Student ID to update: ")).trim();

    if (!id) {
        console.log("Student ID cannot be empty.");
        return;
    }

    try {
        const student = searchStudent(id);

        if (!student) {
            console.log("Student not found.");
            return;
        }

        console.log("\nCurrent Student Details:");
        console.table([student]);

        const name = (await rl.question(
            "Enter new name (press Enter to keep current): "
        )).trim();

        const course = (await rl.question(
            "Enter new course (press Enter to keep current): "
        )).trim();

        const updatedDetails = {
            name: name || student.name,
            course: course || student.course
        };

        updateStudent(id, updatedDetails);

        console.log("Student information updated successfully.");

    } catch (error) {
        console.log("Error:", error.message);
    }
}

// 5. Delete student
async function handleDeleteStudent(rl) {
    const id = (await rl.question("Enter Student ID to delete: ")).trim();

    if (!id) {
        console.log("Student ID cannot be empty.");
        return;
    }

    try {
        const student = searchStudent(id);

        if (!student) {
            console.log("Student not found.");
            return;
        }

        const confirmation = (
            await rl.question(`Delete ${student.name}? (yes/no): `)
        ).trim().toLowerCase();

        if (confirmation !== "yes") {
            console.log("Deletion cancelled.");
            return;
        }

        deleteStudent(id);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

// Export all handler functions
module.exports = {
    handleAddStudent,
    handleViewStudents,
    handleSearchStudent,
    handleUpdateStudent,
    handleDeleteStudent
};
