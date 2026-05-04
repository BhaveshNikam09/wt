<?php
// session.php
$MAX_CONCURRENT_SESSIONS = 3;
$SESSION_TIMEOUT = 300; // 5 minutes in seconds

// Set PHP session expiration garbage collection settings
ini_set('session.gc_maxlifetime', $SESSION_TIMEOUT);
session_set_cookie_params($SESSION_TIMEOUT);
session_start();

$db_file = __DIR__ . '/sessions.sqlite';
$db = new PDO('sqlite:' . $db_file);
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Create the active_sessions table if it doesn't exist
$db->exec("CREATE TABLE IF NOT EXISTS active_sessions (
    session_id TEXT PRIMARY KEY,
    username TEXT,
    last_activity INTEGER
)");

// Cleanup expired sessions globally
$db->exec("DELETE FROM active_sessions WHERE last_activity < " . (time() - $SESSION_TIMEOUT));

// Check if current user's session is expired
if (isset($_SESSION['LAST_ACTIVITY']) && (time() - $_SESSION['LAST_ACTIVITY']) > $SESSION_TIMEOUT) {
    // Session expired locally but maybe not cleaned globally yet
    $expired_username = $_SESSION['username'] ?? '';
    if ($expired_username) {
        $stmt = $db->prepare("DELETE FROM active_sessions WHERE session_id = :sid");
        $stmt->execute([':sid' => session_id()]);
    }
    
    session_unset();
    session_destroy();
    
    // Redirect to login page if not already there
    if (basename($_SERVER['PHP_SELF']) !== 'index.php') {
        header("Location: index.php?error=" . urlencode("Your session has expired due to inactivity."));
        exit();
    }
}

// Update last activity timestamp in PHP session
$_SESSION['LAST_ACTIVITY'] = time();

// Update activity in SQLite if logged in
if (isset($_SESSION['username'])) {
    $stmt = $db->prepare("INSERT OR REPLACE INTO active_sessions (session_id, username, last_activity) VALUES (:sid, :usr, :time)");
    $stmt->execute([
        ':sid' => session_id(),
        ':usr' => $_SESSION['username'],
        ':time' => time()
    ]);
}
?>
