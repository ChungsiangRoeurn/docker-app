const express = require('express');
const mysql = require('mysql2');

const app = express();

const dbConfig = {
  host: "db",
  user: "root",
  password: "root",
  database: "mydb",
};

let db;

function connectWithRetry() {
  db = mysql.createConnection(dbConfig);

  db.connect((err) => {
    if (err) {
      console.error("Database connection failed, retrying in 5 seconds...", err.message);
      setTimeout(connectWithRetry, 5000); // Wait 5 seconds before trying again
    } else {
      console.log("Connected to MySQL 🚀");
    }
  });

  // Handle errors after the initial connection
  db.on('error', (err) => {
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
      connectWithRetry();
    } else {
      throw err;
    }
  });
}

connectWithRetry();

app.get("/", (req, res) => {
  res.send("Hello from Docker API + MySQL 🚀");
});

app.get("/users", (req, res) => {
  db.query("SELECT 1 + 1 AS result", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});