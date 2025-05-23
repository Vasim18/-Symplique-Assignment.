import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Get __dirname equivalent in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create data directory if it doesn't exist
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Initialize database
const dbPath = path.join(dataDir, 'reminders.db');
const db = new sqlite3.Database(dbPath);

// Create tables if they don't exist
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS reminders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      message TEXT NOT NULL,
      notification_type TEXT NOT NULL,
      contact_info TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.post('/api/reminders', (req, res) => {
  const { date, time, message, notificationType, contactInfo } = req.body;
  
  if (!date || !time || !message || !notificationType || !contactInfo) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const stmt = db.prepare(`
    INSERT INTO reminders (date, time, message, notification_type, contact_info)
    VALUES (?, ?, ?, ?, ?)
  `);
  
  stmt.run([date, time, message, notificationType, contactInfo], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to create reminder' });
    }
    
    res.status(201).json({
      id: this.lastID,
      date,
      time,
      message,
      notificationType,
      contactInfo,
      created_at: new Date().toISOString()
    });
  });
  
  stmt.finalize();
});

app.get('/api/reminders', (_, res) => {
  db.all('SELECT * FROM reminders ORDER BY date, time', (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to retrieve reminders' });
    }
    
    // Transform DB column names to camelCase for frontend
    const reminders = rows.map(row => ({
      id: row.id,
      date: row.date,
      time: row.time,
      message: row.message,
      notificationType: row.notification_type,
      contactInfo: row.contact_info,
      created_at: row.created_at
    }));
    
    res.json(reminders);
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});