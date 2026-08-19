const path = require("path");
const express = require("express");
const cors = require("cors");

require("./db"); // ensures schema exists on boot
require("./seed").seedIfEmpty(); // sample data on first boot only

const artisansRouter = require("./routes/artisans");
const bookingsRouter = require("./routes/bookings");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/api/artisans", artisansRouter);
app.use("/api/bookings", bookingsRouter);

app.get("/api/health", (req, res) => res.json({ ok: true }));

// Serve the built React client in production
const clientDist = path.join(__dirname, "..", "client", "dist");
app.use(express.static(clientDist));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  res.sendFile(path.join(clientDist, "index.html"), (err) => {
    if (err) next();
  });
});

app.listen(PORT, () => {
  console.log(`Artisan Finder API running on http://localhost:${PORT}`);
});
