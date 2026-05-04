const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware setup
app.use(express.urlencoded({ extended: true })); // Parse POST bodies
app.use(cookieParser()); // Enable Cookie parsing
app.use(session({        // Enable Sessions
    secret: 'my_secret_key_123',
    resave: false,
    saveUninitialized: true
}));

// Serve static files (like index.html and style.css) from the current directory
app.use(express.static(__dirname));

// Utility function to validate email format using regular expression
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ==========================================
// TASK 2, 3, 4, 5: PROCESS POST METHOD
// ==========================================
app.post('/process', (req, res) => {
    const { name, email, password } = req.body;

    // Task 3: Validate email format
    if (!validateEmail(email)) {
        return res.send(`
            <div style="font-family: 'Inter', sans-serif; padding: 2rem; color: #333;">
                <h3 style="color: #ef4444;">Error: Invalid email format!</h3>
                <p>The email "${email}" is not valid.</p>
                <a href="/" style="color: #3b82f6; text-decoration: none;">&larr; Go back</a>
            </div>
        `);
    }

    // Task 4: Create cookie to store username
    res.cookie('username', name, { maxAge: 900000, httpOnly: true });

    // Task 5: Implement session-based login example
    req.session.isLoggedIn = true;
    req.session.userEmail = email;

    // Success Response
    res.send(`
        <div style="font-family: 'Inter', sans-serif; padding: 2rem; color: #333; max-width: 600px; margin: 0 auto; background: #f9fafb; border-radius: 8px; margin-top: 2rem;">
            <h2 style="color: #10b981;">Registration / Login Successful! (POST Method)</h2>
            <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 1rem 0;">
            <p><strong>Form Data Processed:</strong> ${name}, ${email}</p>
            <p><strong>Email Validated:</strong> Successfully verified format.</p>
            <p><strong>Cookie Created:</strong> Username ("${name}") is now saved in your browser cookies.</p>
            <p><strong>Session Active:</strong> You are now logged in as ${email}.</p>
            <br>
            <div style="display: flex; gap: 1rem;">
                <a href="/dashboard" style="background: #3b82f6; color: white; padding: 0.5rem 1rem; text-decoration: none; border-radius: 6px;">Go to Dashboard</a>
                <a href="/process?test=get_method_demo" style="background: #e5e7eb; color: #374151; padding: 0.5rem 1rem; text-decoration: none; border-radius: 6px;">Test GET Method</a>
            </div>
        </div>
    `);
});

// ==========================================
// TASK 2: PROCESS GET METHOD (Demonstration)
// ==========================================
app.get('/process', (req, res) => {
    // Reading query parameters sent via GET
    const testParam = req.query.test || 'None';
    
    res.send(`
        <div style="font-family: 'Inter', sans-serif; padding: 2rem; color: #333; max-width: 600px; margin: 0 auto;">
            <h2>GET Method Processing</h2>
            <p>This endpoint processed a <strong>GET</strong> request successfully.</p>
            <p>Query Parameter 'test' value: <strong>${testParam}</strong></p>
            <br>
            <a href="/" style="color: #3b82f6; text-decoration: none;">&larr; Go back to form</a>
        </div>
    `);
});

// ==========================================
// DASHBOARD (Verify Session & Cookie)
// ==========================================
app.get('/dashboard', (req, res) => {
    // Check if session exists
    if (!req.session.isLoggedIn) {
        return res.send(`
            <div style="font-family: 'Inter', sans-serif; padding: 2rem; text-align: center;">
                <h3 style="color: #ef4444;">Access Denied</h3>
                <p>You are not logged in. No active session found.</p>
                <a href="/" style="color: #3b82f6;">Login here</a>
            </div>
        `);
    }

    // Read cookie
    const storedUsername = req.cookies.username || 'Guest';

    res.send(`
        <div style="font-family: 'Inter', sans-serif; padding: 2rem; color: #333; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; margin-top: 2rem;">
            <h2>Dashboard</h2>
            <p style="color: #6b7280; margin-bottom: 1rem;">This page is protected by session verification.</p>
            
            <div style="background: #f3f4f6; padding: 1rem; border-radius: 6px; margin-bottom: 1rem;">
                <p><strong>Session Data:</strong> Logged in as <span style="color: #3b82f6;">${req.session.userEmail}</span></p>
                <p><strong>Cookie Data:</strong> Hello, <span style="color: #3b82f6;">${storedUsername}</span>!</p>
            </div>
            
            <a href="/logout" style="background: #ef4444; color: white; padding: 0.5rem 1rem; text-decoration: none; border-radius: 6px; display: inline-block;">Logout</a>
        </div>
    `);
});

// ==========================================
// LOGOUT (Destroy Session & Clear Cookie)
// ==========================================
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.clearCookie('username');
    res.send(`
        <div style="font-family: 'Inter', sans-serif; padding: 2rem; text-align: center;">
            <h3 style="color: #10b981;">Logged out successfully.</h3>
            <p>Your session has been destroyed and the cookie has been cleared.</p>
            <a href="/" style="color: #3b82f6; text-decoration: none;">&larr; Go back home</a>
        </div>
    `);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
