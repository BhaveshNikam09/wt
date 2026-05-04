const API_BASE = '/api/auth';

/* ─── Tab Switching ─────────────────────────────────────────────────────── */
function switchTab(tab) {
    // Hide all panels
    document.querySelectorAll('.panel').forEach(p => p.classList.add('hidden'));
    // Remove active from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

    // Show selected panel
    document.getElementById(`panel-${tab}`).classList.remove('hidden');
    document.getElementById(`tab-${tab}`).classList.add('active');

    // Auto-load users when switching to that tab
    if (tab === 'users') loadUsers();
}

/* ─── Toggle Password Visibility ────────────────────────────────────────── */
function togglePwd(inputId, btn) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
    } else {
        input.type = 'password';
        btn.textContent = '👁';
    }
}

/* ─── Show Result Box ───────────────────────────────────────────────────── */
function showResult(containerId, data, isSuccess) {
    const box = document.getElementById(containerId);
    box.className = `result-box ${isSuccess ? 'success' : 'error'}`;
    box.classList.remove('hidden');

    let html = `<div class="result-status">${isSuccess ? '✓ Success' : '✗ Failed'}</div>`;
    html += `<div class="result-detail">${data.message}</div>`;

    if (data.hashedPassword) {
        html += `
            <div class="hash-label">BCrypt Hash (stored in DB)</div>
            <div class="hash-display">${escapeHtml(data.hashedPassword)}</div>
        `;
    }

    box.innerHTML = html;
}

/* ─── Register Handler ──────────────────────────────────────────────────── */
async function handleRegister(e) {
    e.preventDefault();
    const btn = document.getElementById('registerBtn');
    btn.disabled = true;
    btn.textContent = 'Registering...';

    const payload = {
        username: document.getElementById('reg-username').value.trim(),
        email:    document.getElementById('reg-email').value.trim(),
        password: document.getElementById('reg-password').value
    };

    try {
        const res  = await fetch(`${API_BASE}/register`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(payload)
        });
        const data = await res.json();
        showResult('registerResult', data, res.ok);

        if (res.ok) {
            document.getElementById('registerForm').reset();
        }
    } catch (err) {
        showResult('registerResult', { message: 'Network error. Is the server running?' }, false);
    } finally {
        btn.disabled = false;
        btn.textContent = 'Register';
    }
}

/* ─── Login Handler ─────────────────────────────────────────────────────── */
async function handleLogin(e) {
    e.preventDefault();
    const btn = document.getElementById('loginBtn');
    btn.disabled = true;
    btn.textContent = 'Signing in...';

    const payload = {
        username: document.getElementById('login-username').value.trim(),
        password: document.getElementById('login-password').value
    };

    try {
        const res  = await fetch(`${API_BASE}/login`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(payload)
        });
        const data = await res.json();
        showResult('loginResult', data, res.ok);

        if (res.ok) {
            document.getElementById('login-password').value = '';
        }
    } catch (err) {
        showResult('loginResult', { message: 'Network error. Is the server running?' }, false);
    } finally {
        btn.disabled = false;
        btn.textContent = 'Sign In';
    }
}

/* ─── Load All Users ─────────────────────────────────────────────────────── */
async function loadUsers() {
    const container = document.getElementById('usersContainer');
    container.innerHTML = '<p class="empty-state">Loading...</p>';

    try {
        const res   = await fetch(`${API_BASE}/users`);
        const users = await res.json();

        if (!users.length) {
            container.innerHTML = '<p class="empty-state">No users registered yet. Go to the Register tab to add one.</p>';
            return;
        }

        container.innerHTML = users.map(u => `
            <div class="user-card">
                <div class="user-card-header">
                    <span class="user-name">@${escapeHtml(u.username)}</span>
                    <span class="user-id">ID #${u.id}</span>
                </div>
                <div class="user-email">${escapeHtml(u.email)}</div>
                <div class="user-hash-label">BCrypt Hash</div>
                <div class="user-hash">${escapeHtml(u.password)}</div>
            </div>
        `).join('');
    } catch (err) {
        container.innerHTML = '<p class="empty-state" style="color:#c0392b;">Failed to load users. Is the server running?</p>';
    }
}

/* ─── Utility ────────────────────────────────────────────────────────────── */
function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
