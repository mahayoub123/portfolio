const express = require("express");
const cors = require("cors");
const path = require("path");
const projects = require("./data/projects");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/projects", (_req, res) => res.json(projects));

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  const emailOk = typeof email === "string" && /^\S+@\S+\.\S+$/.test(email);
  if (!name || !emailOk || !message) {
    return res.status(400).json({ error: "Invalid input" });
  }
  // TODO: send an email here (e.g. with nodemailer) or save to a database.
  console.log("New message:", { name, email, message });
  res.json({ ok: true });
});

// Serve the built React app in production
const dist = path.join(__dirname, "../client/dist");
app.use(express.static(dist));
app.get("*", (_req, res, next) =>
  res.sendFile(path.join(dist, "index.html"), (err) => err && next())
);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
