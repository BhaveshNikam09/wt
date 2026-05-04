<?php
// CORS Headers for React Frontend
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database Configuration
$host = 'localhost';
$user = 'root';
$password = ''; // Default XAMPP password
$dbname = 'vit_results_db';

try {
    // Connect to MySQL server
    $pdo = new PDO("mysql:host=$host", $user, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Create database if it doesn't exist
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname`");
    $pdo->exec("USE `$dbname`");
    
    // Create table for storing results if it doesn't exist
    // Using JSON column to store marks dynamically
    $pdo->exec("CREATE TABLE IF NOT EXISTS results (
        id INT AUTO_INCREMENT PRIMARY KEY,
        student_name VARCHAR(100) NOT NULL,
        course VARCHAR(100) NOT NULL,
        marks JSON NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )");
} catch(PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database Connection Failed: " . $e->getMessage()]);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];

// Handle GET Request (Fetch latest record)
if ($method === 'GET') {
    try {
        $stmt = $pdo->query("SELECT * FROM results ORDER BY id DESC LIMIT 1");
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($result) {
            $result['marks'] = json_decode($result['marks'], true);
            echo json_encode(["status" => "success", "data" => $result]);
        } else {
            echo json_encode(["status" => "empty", "message" => "No records found."]);
        }
    } catch(Exception $e) {
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
} 
// Handle POST Request (Save a new record)
elseif ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (isset($data['student_name']) && isset($data['marks'])) {
        try {
            $stmt = $pdo->prepare("INSERT INTO results (student_name, course, marks) VALUES (?, ?, ?)");
            $stmt->execute([
                $data['student_name'],
                $data['course'] ?? 'B.Tech Information Technology',
                json_encode($data['marks'])
            ]);
            echo json_encode(["status" => "success", "message" => "Result saved successfully to MySQL!"]);
        } catch(Exception $e) {
            echo json_encode(["status" => "error", "message" => "Failed to save: " . $e->getMessage()]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "Invalid data provided"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid Request Method"]);
}
?>
