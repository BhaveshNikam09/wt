<?php
require_once 'session.php';

if (isset($_SESSION['username'])) {
    // Remove session from DB
    $stmt = $db->prepare("DELETE FROM active_sessions WHERE session_id = :sid");
    $stmt->execute([':sid' => session_id()]);
}

session_unset();
session_destroy();

header("Location: index.php?success=" . urlencode("You have been successfully logged out."));
exit();
?>
