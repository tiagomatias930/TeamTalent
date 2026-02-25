import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("candidates.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS candidates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT,
    position TEXT NOT NULL,
    experience INTEGER,
    status TEXT DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Seed data if empty
const count = db.prepare("SELECT COUNT(*) as count FROM candidates").get() as { count: number };
if (count.count === 0) {
  const seed = [
    ['Alice Johnson', 'alice@example.com', '934-0101', 'Senior Frontend Engineer', 6],
    ['Tiago Matias', 'tiago@example.com', '223-0102', 'Product Manager', 4],
    ['Charlie Brown', 'charlie@example.com', '955-0103', 'UX Designer', 3],
    ['Diana Prince', 'diana@example.com', '925-0104', 'Backend Developer', 8],
  ];
  const insert = db.prepare("INSERT INTO candidates (name, email, phone, position, experience) VALUES (?, ?, ?, ?, ?)");
  seed.forEach(row => insert.run(...row));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/candidates", (req, res) => {
    try {
      const candidates = db.prepare("SELECT * FROM candidates ORDER BY created_at DESC").all();
      res.json(candidates);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch candidates" });
    }
  });

  app.post("/api/candidates", (req, res) => {
    const { name, email, phone, position, experience } = req.body;
    
    if (!name || !email || !position) {
      return res.status(400).json({ error: "Name, email and position are required" });
    }

    try {
      const info = db.prepare(
        "INSERT INTO candidates (name, email, phone, position, experience) VALUES (?, ?, ?, ?, ?)"
      ).run(name, email, phone, position, experience);
      
      const newCandidate = db.prepare("SELECT * FROM candidates WHERE id = ?").get(info.lastInsertRowid);
      res.status(201).json(newCandidate);
    } catch (error: any) {
      if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
        res.status(400).json({ error: "Email already exists" });
      } else {
        res.status(500).json({ error: "Failed to create candidate" });
      }
    }
  });

  app.delete("/api/candidates/:id", (req, res) => {
    const { id } = req.params;
    try {
      db.prepare("DELETE FROM candidates WHERE id = ?").run(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete candidate" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
