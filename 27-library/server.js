const express = require('express');
const Database = require('better-sqlite3');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize SQLite database
const db = new Database('library.db');

// Create Books table
db.exec(`
  CREATE TABLE IF NOT EXISTS books (
    book_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    title     TEXT    NOT NULL,
    author    TEXT    NOT NULL,
    year      INTEGER NOT NULL
  )
`);

// Seed some initial records if the table is empty
const count = db.prepare('SELECT COUNT(*) as cnt FROM books').get();
if (count.cnt === 0) {
  const insert = db.prepare('INSERT INTO books (title, author, year) VALUES (?, ?, ?)');
  const seed = [
    ['The Great Gatsby',          'F. Scott Fitzgerald', 1925],
    ['To Kill a Mockingbird',     'Harper Lee',          1960],
    ['1984',                      'George Orwell',       1949],
    ['Pride and Prejudice',       'Jane Austen',         1813],
    ['The Alchemist',             'Paulo Coelho',        1988],
    ['Harry Potter and the Sorcerer\'s Stone', 'J.K. Rowling', 1997],
  ];
  seed.forEach(([title, author, year]) => insert.run(title, author, year));
  console.log('✔  Seeded 6 sample books');
}

// ── Routes ──────────────────────────────────────────────

// GET all books
app.get('/api/books', (req, res) => {
  const books = db.prepare('SELECT * FROM books ORDER BY book_id DESC').all();
  res.json(books);
});

// POST add a book
app.post('/api/books', (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json({ error: 'title, author, and year are required.' });
  }
  if (isNaN(year) || year < 1 || year > new Date().getFullYear()) {
    return res.status(400).json({ error: 'Please provide a valid year.' });
  }
  const stmt = db.prepare('INSERT INTO books (title, author, year) VALUES (?, ?, ?)');
  const info = stmt.run(title.trim(), author.trim(), parseInt(year));
  const newBook = db.prepare('SELECT * FROM books WHERE book_id = ?').get(info.lastInsertRowid);
  res.status(201).json(newBook);
});

// Start server
app.listen(PORT, () => {
  console.log(`\n📚  Library app running at http://localhost:${PORT}\n`);
});
