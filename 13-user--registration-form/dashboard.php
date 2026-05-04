<?php
session_start();
require_once 'config.php';

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    if (isset($_COOKIE['user_login'])) {
        $user_id = $_COOKIE['user_login'];
        $stmt = $conn->prepare("SELECT id, username FROM users WHERE id = ?");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows == 1) {
            $user = $result->fetch_assoc();
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];
        } else {
            // Invalid cookie
            setcookie('user_login', '', time() - 3600, "/");
            header("Location: login.php");
            exit();
        }
    } else {
        header("Location: login.php");
        exit();
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - User System</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container dashboard-container">
        <h2>Dashboard</h2>
        <p>Welcome back, <strong><?php echo htmlspecialchars($_SESSION['username']); ?></strong>! You have successfully logged in.</p>
        
        <a href="logout.php" class="btn" style="background-color: #d70015;">Logout</a>
    </div>
</body>
</html>
