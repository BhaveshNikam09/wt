<?php
$host = "localhost";
$username = "root";
$password = "";
$dbname = "airplane_booking";

try {
    // Connect without database to create it if it doesn't exist
    $pdo = new PDO("mysql:host=$host", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Create database
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname`");
    $pdo->exec("USE `$dbname`");

    // Create seats table
    $sql = "CREATE TABLE IF NOT EXISTS seats (
        id INT AUTO_INCREMENT PRIMARY KEY,
        seat_number VARCHAR(10) NOT NULL UNIQUE,
        status ENUM('available', 'booked') NOT NULL DEFAULT 'available',
        booked_by VARCHAR(100) DEFAULT NULL
    )";
    $pdo->exec($sql);

    // Initialize seats if table is empty
    $stmt = $pdo->query("SELECT COUNT(*) FROM seats");
    if ($stmt->fetchColumn() == 0) {
        $rows = 10;
        $cols = ['A', 'B', 'C', 'D', 'E', 'F'];
        $insertStmt = $pdo->prepare("INSERT INTO seats (seat_number, status) VALUES (:seat_number, 'available')");
        
        for ($i = 1; $i <= $rows; $i++) {
            foreach ($cols as $col) {
                $seat = $i . $col;
                $insertStmt->execute(['seat_number' => $seat]);
            }
        }
    }
} catch (PDOException $e) {
    die("Database Connection failed: " . $e->getMessage());
}
?>
