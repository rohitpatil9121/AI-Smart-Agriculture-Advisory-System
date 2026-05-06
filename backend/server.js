require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error(err);
  } else {
    console.log("Connected to MySQL 🚀");
  }
});

app.get("/", (req, res) => {
  res.send("API running 🚀");
});

app.get("/farmers", (req, res) => {

  db.query("SELECT * FROM farmers", (err, result) => {

    if (err) {
      return res.send(err);
    }

    res.json(result);

  });
});

app.post("/add", (req, res) => {

  const { name, crop, location } = req.body;

  db.query(
    "INSERT INTO farmers (name, crop, location) VALUES (?, ?, ?)",
    [name, crop, location],
    (err, result) => {

      if (err) {
        return res.send(err);
      }

      res.send("Farmer added");

    }
  );
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
