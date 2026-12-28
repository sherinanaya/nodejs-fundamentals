
const http = require("http");

// Student information
const students = [
    {
        id: 101,
        name: "Sherin",
        role: "SDE Intern"
    },
    {
        id: 102,
        name: "Hema",
        role: "SDE Intern"
    },
    {
        id: 103,
        name: "Srilakshmi",
        role: "SDE Intern"
    }
];

// 1. Creating an HTTP server
const server = http.createServer((req, res) => {

    // 2. Handling the home endpoint
    if (req.url === "/" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Welcome to Node.js");

    }

    // 3. Handling the students endpoint
    else if (req.url === "/students" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(students, null, 2));

    }

    // 4. Handling the about endpoint
    else if (req.url === "/about" && req.method === "GET") {

        const appInfo = {
            application: "Node.js Fundamentals",
            description: "A basic Student Management Server",
            technology: "Node.js",
            purpose: "Learning HTTP module"
        };

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(appInfo, null, 2));

    }

    // 5. Handling invalid routes
    else {

        res.writeHead(404, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "404 - Route Not Found"
        }));

    }

});

// 6. Start the server on port 3000
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
