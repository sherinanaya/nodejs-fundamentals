# Node.js Fundamentals – Day 22

## Project Overview

This project demonstrates the fundamentals of Node.js through built-in modules and a command-line Student Management System.

## Technologies Used

- Node.js
- JavaScript
- npm
- JSON
- Git and GitHub

## Project Structure

- `app.js` – Main application entry point.
- `modules/` – Demonstrations of Node.js built-in modules.
- `student-management/` – Command-line Student Management System.
- `data/` – Stores file handling practice data.
- `package.json` – Project configuration and scripts.
- `package-lock.json` – Exact dependency information.

## Node.js Modules Covered

1. **File System (fs):** Creating, reading, appending, renaming and deleting files.
2. **Path:** Working with file and directory paths.
3. **OS:** Retrieving operating system and hardware information.
4. **Events:** Handling custom events using EventEmitter.
5. **HTTP:** Creating a basic HTTP server with different endpoints.

## Student Management System

The command-line application supports:

- Adding a student.
- Viewing all students.
- Searching for a student by ID.
- Updating student information.
- Deleting a student.

Student information is stored locally in `student-management/students.json` using the built-in fs module.

The project also uses:
- Path module for file paths.
- Events module for student addition and deletion events.
- OS module for displaying system information.

## How to Run

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd nodejs-fundamentals
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Run the main application

```bash
node student-management/app.js
```

### 5. Run individual module examples

```bash
node modules/fileSystem.js
node modules/pathExample.js
node modules/osExample.js
node modules/eventsExample.js
node modules/httpServer.js
```

## HTTP Endpoints

Start the HTTP server:

```bash
node modules/httpServer.js
```

| Endpoint | Expected Response |
|---|---|
| `/` | Welcome to Node.js |
| `/students` | Student list in JSON |
| `/about` | Application information |
| Invalid route | 404 Not Found |

The server runs on port 3000.



## Learning Outcomes

- Understanding Node.js fundamentals.
- Working with built-in modules.
- Understanding synchronous and asynchronous file operations.
- Implementing event-driven programming.
- Creating an HTTP server.
- Building a file-based command-line application.
- Managing project dependencies using npm.
