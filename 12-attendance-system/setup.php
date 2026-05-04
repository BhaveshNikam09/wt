<?php
require_once 'config.php';

try {
    // Create students table
    $sqlStudents = "CREATE TABLE IF NOT EXISTS students (
        id INT(11) AUTO_INCREMENT PRIMARY KEY,
        roll_no VARCHAR(20) NOT NULL UNIQUE,
        first_name VARCHAR(50) NOT NULL,
        last_name VARCHAR(50) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    $pdo->exec($sqlStudents);
    
    // Create attendance table for future task
    $sqlAttendance = "CREATE TABLE IF NOT EXISTS attendance (
        id INT(11) AUTO_INCREMENT PRIMARY KEY,
        student_id INT(11) NOT NULL,
        attendance_date DATE NOT NULL,
        status ENUM('Present', 'Absent') NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
        UNIQUE KEY unique_attendance (student_id, attendance_date)
    )";
    $pdo->exec($sqlAttendance);

    echo "Database setup completed successfully. Tables are ready.";
} catch(PDOException $e) {
    die("Setup Error: " . $e->getMessage());
}
?>
