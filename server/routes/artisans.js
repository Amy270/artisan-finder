const express = require("express");
const db = require("../db");

const router = express.Router();

// GET /api/artisans?q=&trade=&location=&verifiedOnly=
router.get("/", (req, res) => {
  const { q = "", trade = "", location = "", verifiedOnly = "" } = req.query;

  let sql = "SELECT * FROM artisans WHERE 1=1";
  const params = [];

  if (q) {
    sql += " AND (name LIKE ? OR trade LIKE ? OR bio LIKE ?)";
    const like = `%${q}%`;
    params.push(like, like, like);
  }
  if (trade) {
    sql += " AND trade = ?";
    params.push(trade);
  }
  if (location) {
    sql += " AND location LIKE ?";
    params.push(`%${location}%`);
  }
  if (verifiedOnly === "true") {
    sql += " AND verified = 1";
  }

  sql += " ORDER BY verified DESC, rating DESC";

  const rows = db.prepare(sql).all(...params);
  res.json(rows);
});

// GET /api/artisans/trades  -> distinct list for filter chips
router.get("/trades", (req, res) => {
  const rows = db
    .prepare("SELECT DISTINCT trade FROM artisans ORDER BY trade")
    .all();
  res.json(rows.map((r) => r.trade));
});

// GET /api/artisans/:id
router.get("/:id", (req, res) => {
  const artisan = db
    .prepare("SELECT * FROM artisans WHERE id = ?")
    .get(req.params.id);
  if (!artisan) return res.status(404).json({ error: "Artisan not found" });
  res.json(artisan);
});

module.exports = router;
