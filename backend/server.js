const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const PORT = 5000;

// ✅ CORS middleware
app.use(cors({
  origin: "http://localhost:3000", // React app
  methods: ["GET", "POST"]
}));
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Rit@54321',
  database: 'simpledb'
});

db.connect(err => {
  if (err) {
    console.error("❌ DB connection error:", err);
    process.exit(1); // Stop server if DB cannot connect
  } else {
    console.log("✅ Connected to MySQL database");
  }
});

// Routes
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results); // MySQL2 returns plain objects, no need to parse
  });
});

app.post('/users', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Name is required" });

  db.query('INSERT INTO users (name) VALUES (?)', [name], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, name });
  });
});

// Start server with robust error handling
app.listen(PORT, (err) => {
  if (err) {
    console.error("❌ Server failed to start:", err);
    process.exit(1);
  }
  console.log(`✅ Server running on http://localhost:${PORT}`);
});





