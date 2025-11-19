const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

// Create MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Test DB connection
db.connect((err) => {
  if (err) {
    console.log("❌ DB Connection Failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// Routes
app.get("/", (req, res) => {
  res.send("API is Running with Docker + MySQL!");
});

app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) return res.json({ error: err });
    res.json(results);
  });
});

app.post("/users", (req, res) => {
  const { name } = req.body;
  db.query("INSERT INTO users (name) VALUES (?)", [name], (err) => {
    if (err) return res.json({ error: err });
    res.json({ message: "User added!" });
  });
});

app.listen(8080, () => console.log("🚀 API running on port 8080"));

