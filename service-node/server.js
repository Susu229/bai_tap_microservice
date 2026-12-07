const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");

const app = express();
app.use(cors());

fs.mkdirSync("/data", { recursive: true });
const db = new sqlite3.Database("/data/products.db");

db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS product (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, price REAL)");
  db.get("SELECT COUNT(*) AS cnt FROM product", (err, row) => {
    if (!err && row.cnt === 0) {
      db.run("INSERT INTO product (name, price) VALUES ('Ban phim co', 1250000), ('Chuot khong day', 650000)");
    }
  });
});

app.get("/api/products", (req, res) => {
  db.all("SELECT id, name, price FROM product", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.listen(8002, () => console.log("Node service ready on 8002"));
