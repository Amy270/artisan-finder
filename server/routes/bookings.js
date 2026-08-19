const express = require("express");
const db = require("../db");

const router = express.Router();

function makeTicketCode() {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const stamp = Date.now().toString().slice(-4);
  return `AF-${rand}${stamp}`;
}

// POST /api/bookings
router.post("/", (req, res) => {
  const {
    artisan_id,
    customer_name,
    customer_phone,
    job_description,
    preferred_date,
    preferred_time,
  } = req.body;

  if (!artisan_id || !customer_name || !customer_phone || !job_description || !preferred_date) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const artisan = db.prepare("SELECT id FROM artisans WHERE id = ?").get(artisan_id);
  if (!artisan) return res.status(404).json({ error: "Artisan not found" });

  const ticket_code = makeTicketCode();

  const result = db
    .prepare(
      `INSERT INTO bookings
       (artisan_id, customer_name, customer_phone, job_description, preferred_date, preferred_time, ticket_code)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      artisan_id,
      customer_name,
      customer_phone,
      job_description,
      preferred_date,
      preferred_time || "",
      ticket_code
    );

  const booking = db
    .prepare("SELECT * FROM bookings WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json(booking);
});

// GET /api/bookings/:id
router.get("/:id", (req, res) => {
  const booking = db
    .prepare("SELECT * FROM bookings WHERE id = ?")
    .get(req.params.id);
  if (!booking) return res.status(404).json({ error: "Booking not found" });
  res.json(booking);
});

module.exports = router;
