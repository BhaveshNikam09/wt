<?php
// db.php
$host = 'localhost';
$username = 'root'; // default XAMPP username
$password = ''; // default XAMPP password

try {
    $pdo = new PDO("mysql:host=$host", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Auto-create database if it doesn't exist
    $pdo->exec("CREATE DATABASE IF NOT EXISTS complaint_management_db");
    $pdo->exec("USE complaint_management_db");

    // Auto-create the complaints table
    $pdo->exec("CREATE TABLE IF NOT EXISTS complaints (
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(150) NOT NULL,
        email_address VARCHAR(150) NOT NULL,
        organization VARCHAR(100) NOT NULL,
        department VARCHAR(100) NOT NULL,
        complaint_details TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'Under Review',
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )");

} catch (PDOException $e) {
    die("Database connection failed. Please ensure MySQL is running. Error: " . $e->getMessage());
}
?>
