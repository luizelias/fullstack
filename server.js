//
// ------------------------------------------------------------
// SERVER.JS — FULL COMMENTED VERSION FOR LEARNING
// ------------------------------------------------------------
//
// This file creates a minimal backend server using Node.js,
// Express, and SQLite. It also serves a simple HTML frontend.
// The goal is to understand exactly how each part works.
//


// ------------------------------------------------------------
// 1. IMPORT REQUIRED MODULES
// ------------------------------------------------------------

// Express: small web framework that simplifies HTTP routing
const express = require("express");

// path: built-in Node module for handling file paths safely
const path = require("path");

// sqlite3: Node.js library for reading/writing SQLite databases
const sqlite3 = require("sqlite3").verbose();


// ------------------------------------------------------------
// 2. INITIALIZE EXPRESS APP AND DEFINE PORT
// ------------------------------------------------------------

// Create an Express application
const app = express();

// Use Render's PORT if present, otherwise default to 3000
const PORT = process.env.PORT || 3000;


// ------------------------------------------------------------
// 3. INITIALIZE SQLITE DATABASE
// ------------------------------------------------------------
//
// SQLite stores all data in a single file, in this case "data.db".
// If "data.db" doesn't exist, SQLite will CREATE it automatically.
//
// `sqlite3.Database("./data.db")` opens (or creates) the file.
// Then we create a table named "messages" if it doesn't exist.
//

const db = new sqlite3.Database("./data.db");

db.serialize(() => {
    // Create table with two columns:
    // - "id" auto-increments automatically
    // - "text" stores the message content
    db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL
    )
  `);
});


// ------------------------------------------------------------
// 4. MIDDLEWARE CONFIGURATION
// ------------------------------------------------------------
//
// Middleware are functions that run BEFORE reaching your routes.
// Here we enable two common middlewares:
//
// - express.json(): parses JSON bodies (POST requests with JSON)
// - express.urlencoded(): parses form data (HTML forms)
// - express.static(): serves static files from the "public" folder
//

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve all files inside "public" at the root URL
// Example: public/index.html → http://localhost:3000/index.html
app.use(express.static(path.join(__dirname, "public")));


// ------------------------------------------------------------
// 5. API ROUTE: GET /api/messages
// ------------------------------------------------------------
//
// Purpose: Return ALL messages stored in the SQLite database.
// SQL used: SELECT id, text FROM messages ORDER BY id DESC
//
// The frontend (index.html) calls this route when it wants to
// refresh the list of saved messages.
//

app.get("/api/messages", (req, res) => {
    db.all("SELECT id, text FROM messages ORDER BY id DESC", [], (err, rows) => {
        if (err) {
            // If a DB error occurs (rare), return HTTP 500
            return res.status(500).json({ error: err.message });
        }

        // Send the array of messages back as JSON
        res.json(rows);
    });
});


// ------------------------------------------------------------
// 6. API ROUTE: POST /api/messages
// ------------------------------------------------------------
//
// Purpose: Insert a NEW message into the database.
//
// Expected JSON body from frontend:
//    { "text": "Hello world" }
//
// SQL used: INSERT INTO messages (text) VALUES (?)
// The "(?)" is a placeholder for safe parameter binding.
//

app.post("/api/messages", (req, res) => {
    const text = (req.body.text || "").trim();

    // Safety check: message string cannot be empty
    if (!text) {
        return res.status(400).json({ error: "text is required" });
    }

    // Insert the new message into the DB
    db.run("INSERT INTO messages (text) VALUES (?)", [text], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        // SQLite gives us the ID of the newly inserted row via this.lastID
        res.json({ id: this.lastID, text });
    });
});


// ------------------------------------------------------------
// 7. START THE SERVER
// ------------------------------------------------------------
//
// app.listen(PORT)
// ================
// This makes the server start accepting connections.
//
// After running `npm start`:
//   Visit http://localhost:3000
//
// Express will:
// - Serve your frontend from /public
// - Provide API endpoints under /api/...
//

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

