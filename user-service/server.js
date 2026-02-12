const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const pool = require("./db");
const { auth, adminOnly } = require("./middleware");

const app = express();
app.use(cors());
app.use(express.json());

// Create users table if it doesn't exist
(async () => {
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) UNIQUE,
      password VARCHAR(255),
      role ENUM('USER','ADMIN') DEFAULT 'USER'
    )
  `);
})();

// LOGIN
app.post("/login", async (req, res) => {
  const [rows] = await pool.execute(
    "SELECT * FROM users WHERE username = ?",
    [req.body.username]
  );
  const user = rows[0];
  if (!user) return res.status(400).json({ error: "Invalid credentials" });

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.status(400).json({ error: "Invalid credentials" });

  const token = jwt.sign(
    { id: user.id, role: user.role, username: user.username },
    "SECRET"
  );

  // Call Audit Service
  axios.post("http://localhost:4001/audit", {
    action: "LOGIN",
    performedBy: user.username,
    timestamp: new Date().toISOString()
  }).catch(() => {}); // ignore audit errors

  res.json({ token });
});

// CREATE USER (ADMIN)
app.post("/users", auth, adminOnly, async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);

  await pool.execute(
    "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
    [req.body.username, hashed, req.body.role || "USER"]
  );

  axios.post("http://localhost:4001/audit", {
    action: "CREATE_USER",
    performedBy: req.user.username,
    targetUser: req.body.username,
    timestamp: new Date().toISOString()
  }).catch(() => {});

  res.status(201).json({ message: "User created" });
});


// GET USERS
app.get("/users", auth, async (req, res) => {
  const [users] = await pool.execute("SELECT id, username, role FROM users");
  res.json(users);
});

// GET AUDIT (ADMIN)
app.get("/audit", auth, adminOnly, async (req, res) => {
  const response = await axios.get("http://localhost:4001/audit");
  res.json(response.data);
});

app.listen(4000, () => console.log("User Service running on 4000"));
