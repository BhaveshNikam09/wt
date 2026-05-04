const API = 'http://localhost:3000/api/books';

let allBooks = [];   // full list for client-side search

// ── Helpers ──────────────────────────────────────────────

function showToast(msg, isError = false) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show' + (isError ? ' error' : '');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.className = 'toast'; }, 2800);
}

function updateStats(count) {
  document.getElementById('total-books').textContent =
    `${count} book${count !== 1 ? 's' : ''} in collection`;
}

function renderBooks(books) {
  const list   = document.getElementById('book-list');
  const empty  = document.getElementById('empty-state');
  list.innerHTML = '';

  if (!books.length) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  books.forEach((book, i) => {
    const li = document.createElement('li');
    li.className = 'book-item';
    li.style.animationDelay = `${i * 40}ms`;
    li.innerHTML = `
      <div class="book-id-badge">#${book.book_id}</div>
      <div class="book-info">
        <div class="book-title">${escHtml(book.title)}</div>
        <div class="book-meta">by ${escHtml(book.author)}</div>
        <span class="book-year-tag">${book.year}</span>
      </div>`;
    list.appendChild(li);
  });
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Fetch all books ───────────────────────────────────────

async function loadBooks() {
  document.getElementById('loading-state').hidden = false;
  try {
    const res  = await fetch(API);
    allBooks   = await res.json();
    document.getElementById('loading-state').hidden = true;
    renderBooks(allBooks);
    updateStats(allBooks.length);
  } catch (err) {
    document.getElementById('loading-state').textContent = 'Could not load books.';
    showToast('Failed to fetch books.', true);
  }
}

// ── Add book ─────────────────────────────────────────────

document.getElementById('book-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errorEl = document.getElementById('form-error');
  errorEl.textContent = '';

  const title  = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();
  const year   = document.getElementById('year').value.trim();

  if (!title || !author || !year) {
    errorEl.textContent = 'Please fill in all fields.';
    return;
  }

  const btn   = document.getElementById('submit-btn');
  const label = btn.querySelector('.btn-label');
  const loader = btn.querySelector('.btn-loader');
  btn.disabled = true;
  label.hidden = true;
  loader.hidden = false;

  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, author, year: parseInt(year) }),
    });

    const data = await res.json();

    if (!res.ok) {
      errorEl.textContent = data.error || 'Something went wrong.';
      return;
    }

    // Prepend new book to list
    allBooks.unshift(data);
    filterBooks();
    updateStats(allBooks.length);
    e.target.reset();
    showToast(`"${data.title}" added successfully!`);
  } catch {
    errorEl.textContent = 'Network error. Please try again.';
    showToast('Network error.', true);
  } finally {
    btn.disabled = false;
    label.hidden = false;
    loader.hidden = true;
  }
});

// ── Search / filter ───────────────────────────────────────

function filterBooks() {
  const q = document.getElementById('search-input').value.toLowerCase();
  const filtered = q
    ? allBooks.filter(b =>
        b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))
    : allBooks;
  renderBooks(filtered);
}

document.getElementById('search-input').addEventListener('input', filterBooks);

// ── Init ─────────────────────────────────────────────────
loadBooks();
