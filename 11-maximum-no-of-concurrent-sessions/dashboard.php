<?php
require_once 'session.php';

// Require login
if (!isset($_SESSION['username'])) {
    header("Location: index.php?error=" . urlencode("Please log in first."));
    exit();
}

$username = $_SESSION['username'];

// Get current active sessions count for this user
$stmt = $db->prepare("SELECT COUNT(*) FROM active_sessions WHERE username = :usr");
$stmt->execute([':usr' => $username]);
$session_count = $stmt->fetchColumn();

// Time remaining (approximate, since it counts from LAST_ACTIVITY)
$time_active = time() - $_SESSION['LAST_ACTIVITY'];
$time_remaining = $SESSION_TIMEOUT - $time_active;
$minutes_remaining = floor($time_remaining / 60);
$seconds_remaining = $time_remaining % 60;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <script>
        // Start countdown and reload on timeout
        let timeLeft = <?php echo $time_remaining; ?>;
        
        function updateCountdown() {
            if (timeLeft <= 0) {
                window.location.reload();
                return;
            }
            
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            
            const displayMin = minutes < 10 ? '0' + minutes : minutes;
            const displaySec = seconds < 10 ? '0' + seconds : seconds;
            
            document.getElementById('countdown').textContent = `${displayMin}m ${displaySec}s`;
            timeLeft--;
        }
        
        setInterval(updateCountdown, 1000);
    </script>
</head>
<body>
    <div class="container" style="max-width: 500px;">
        <h2>Welcome, <?php echo htmlspecialchars($username); ?>!</h2>
        
        <div class="alert alert-info">
            You are successfully logged in. Your session is active and secure.
        </div>
        
        <div class="dashboard-stats">
            <div class="stat-box">
                <div class="stat-value"><?php echo $session_count; ?>/<?php echo $MAX_CONCURRENT_SESSIONS; ?></div>
                <div class="stat-label">Active Sessions</div>
            </div>
            <div class="stat-box">
                <div class="stat-value" id="countdown">
                    <?php echo str_pad($minutes_remaining, 2, '0', STR_PAD_LEFT); ?>m 
                    <?php echo str_pad($seconds_remaining, 2, '0', STR_PAD_LEFT); ?>s
                </div>
                <div class="stat-label">Session Expires</div>
            </div>
        </div>

        <a href="logout.php" class="btn">Log Out</a>
    </div>
</body>
</html>
