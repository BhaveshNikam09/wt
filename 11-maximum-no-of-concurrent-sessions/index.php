<?php
require_once 'session.php';

// Redirect to dashboard if already logged in
if (isset($_SESSION['username'])) {
    header("Location: dashboard.php");
    exit();
}

$error = $_GET['error'] ?? '';
$success = $_GET['success'] ?? '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    
    if (!empty($username)) {
        // Count active sessions for this user (excluding current session, which isn't assigned to a user yet)
        $stmt = $db->prepare("SELECT COUNT(*) FROM active_sessions WHERE username = :usr AND session_id != :sid");
        $stmt->execute([
            ':usr' => $username,
            ':sid' => session_id()
        ]);
        
        $count = $stmt->fetchColumn();
        
        if ($count >= $MAX_CONCURRENT_SESSIONS) {
            $error = "Maximum concurrent sessions ($MAX_CONCURRENT_SESSIONS) reached. Please wait for an existing session to expire or log out from another device.";
        } else {
            $_SESSION['username'] = $username;
            header("Location: dashboard.php");
            exit();
        }
    } else {
        $error = "Please enter a username.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Session Management</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <div class="container">
        <h2>Sign In</h2>
        
        <?php if ($error): ?>
            <div class="alert alert-error"><?php echo htmlspecialchars($error); ?></div>
        <?php endif; ?>

        <?php if ($success): ?>
            <div class="alert alert-success"><?php echo htmlspecialchars($success); ?></div>
        <?php endif; ?>

        <form method="POST" action="index.php">
            <div class="form-group">
                <label for="username">Username</label>
                <input type="text" id="username" name="username" placeholder="Enter your username" required autofocus>
            </div>
            <button type="submit" class="btn">Log In</button>
        </form>
        <p class="footer-text">Session limits: Max 3 concurrent devices. Timeout: 5 mins.</p>
    </div>
</body>
</html>
