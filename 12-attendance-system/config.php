<?php
$host = 'localhost';
$dbname = 'attendance_db';
$username = 'root';
$password = '';

try {
    // First connect without database to create it if needed
    $pdo = new PDO("mysql:host=$host", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Create database and switch to it
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname`");
    $pdo->exec("USE `$dbname`");
    
} catch(PDOException $e) {
    die("Database Connection Error: " . $e->getMessage());
}
?>
