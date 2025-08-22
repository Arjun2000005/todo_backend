const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
    host: '3.215.211.191',
    user: 'admin',
    password: 'katamanaku',
    database: 'todo'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL');
});

// Create Todo table (run once)
app.get('/createtable', (req, res) => {
    const sql = `
        CREATE TABLE IF NOT EXISTS todos (
            id INT AUTO_INCREMENT PRIMARY KEY,
            task VARCHAR(255) NOT NULL,
            done BOOLEAN DEFAULT false
        )
    `;
    db.query(sql, (err, result) => {
        if (err) throw err;
        res.send('Table created or already exists');
    });
});

// Get all todos
app.get('/todos', (req, res) => {
    db.query('SELECT * FROM todos', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Add a todo
app.post('/todos', (req, res) => {
    const { task } = req.body;
    db.query('INSERT INTO todos (task) VALUES (?)', [task], (err, result) => {
        if (err) throw err;
        res.json({ id: result.insertId, task, done: false });
    });
});

// Update todo status
app.put('/todos/:id', (req, res) => {
    const { id } = req.params;
    const { done } = req.body;
    db.query('UPDATE todos SET done = ? WHERE id = ?', [done, id], (err) => {
        if (err) throw err;
        res.json({ id, done });
    });
});

// Delete todo
app.delete('/todos/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM todos WHERE id = ?', [id], (err) => {
        if (err) throw err;
        res.json({ id });
    });
});

app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});
