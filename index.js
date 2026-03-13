const express = require("express");

const app = express();
const PORT = 3000;

// Sample data
const users = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com" },
    { id: 2, name: "Bob Smith", email: "bob@example.com" },
    { id: 3, name: "Charlie Brown", email: "charlie@example.com" },
];

const todos = [
    { id: 1, title: "Buy groceries", completed: false },
    { id: 2, title: "Read a book", completed: true },
    { id: 3, title: "Go for a walk", completed: false },
];

const blogs = [
    { id: 1, title: "Getting Started with Node.js", author: "Alice Johnson" },
    { id: 2, title: "Understanding REST APIs", author: "Bob Smith" },
    { id: 3, title: "Express.js Tips and Tricks", author: "Charlie Brown" },
];

// Routes
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the Simple Node.js Backend!",
        endpoints: ["/users", "/todos", "/blogs"],
    });
});

app.get("/users", (req, res) => {
    res.json(users);
});

app.get("/todos", (req, res) => {
    res.json(todos);
});

app.get("/blogs", (req, res) => {
    res.json(blogs);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
