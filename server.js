const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname)); // Serves index.html from the current folder

// 1. Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root123', 
    database: 'student_db'
});

db.connect(err => {
    if (err) {
        console.error("❌ MySQL Connection Failed: " + err.message);
        return;
    }
    console.log("✅ MySQL Connected!");
});

// 2. Route: Get all students (READ)
app.get('/api/students', (req, res) => {
    const sql = "SELECT * FROM students ORDER BY id DESC";
    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Database read error" });
        }
        res.json(results);
    });
});

// 3. Route: Add a student (CREATE)
app.post('/api/students', (req, res) => {
    const { name, email, course } = req.body;
    
    if (!name || !email || !course) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const sql = "INSERT INTO students (name, email, course) VALUES (?, ?, ?)";
    db.query(sql, [name, email, course], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Database write error" });
        }
        res.json({ message: "Student added!", id: result.insertId });
    });
});

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running at: http://localhost:${PORT}`);
});