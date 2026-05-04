<?php
require_once 'config.php';

$message = '';
$messageType = '';

// Handle form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $attendance_date = $_POST['attendance_date'] ?? date('Y-m-d');
    $attendance_data = $_POST['attendance'] ?? []; // Array of student IDs who are present

    try {
        $pdo->beginTransaction();

        // Get all students
        $stmt = $pdo->query("SELECT id FROM students");
        $all_students = $stmt->fetchAll(PDO::FETCH_COLUMN);

        // Prepare insert/update statement
        $insertStmt = $pdo->prepare("
            INSERT INTO attendance (student_id, attendance_date, status) 
            VALUES (?, ?, ?) 
            ON DUPLICATE KEY UPDATE status = VALUES(status)
        ");

        foreach ($all_students as $student_id) {
            $status = in_array($student_id, $attendance_data) ? 'Present' : 'Absent';
            $insertStmt->execute([$student_id, $attendance_date, $status]);
        }

        $pdo->commit();
        $message = "Attendance saved successfully for " . htmlspecialchars($attendance_date) . "!";
        $messageType = "success";
    } catch (PDOException $e) {
        $pdo->rollBack();
        $message = "Failed to save attendance. " . $e->getMessage();
        $messageType = "error";
    }
}

// Fetch all students to display in the form
try {
    $stmt = $pdo->query("SELECT id, roll_no, first_name, last_name FROM students ORDER BY roll_no ASC");
    $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    $students = [];
    $message = "Error fetching students: " . $e->getMessage();
    $messageType = "error";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Take Attendance | Attendance System</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .container {
            max-width: 650px;
        }
        .attendance-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 1rem;
            margin-bottom: 1.5rem;
        }
        .attendance-table th, .attendance-table td {
            padding: 0.85rem;
            text-align: left;
            border-bottom: 1px solid #e2e8f0;
        }
        .attendance-table th {
            background-color: #f8fafc;
            color: #34495e;
            font-weight: 600;
        }
        .attendance-table tr:hover {
            background-color: #f1f5f9;
        }
        .checkbox-wrapper {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        input[type="checkbox"] {
            width: 1.25rem;
            height: 1.25rem;
            cursor: pointer;
            accent-color: #3498db;
        }
        .date-picker {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 1rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid #e2e8f0;
        }
        .date-picker label {
            font-weight: 500;
            color: #34495e;
            font-size: 1.05rem;
        }
        .date-picker input[type="date"] {
            padding: 0.6rem;
            border: 1px solid #dcdde1;
            border-radius: 6px;
            font-family: inherit;
            color: #2c3e50;
        }
        .date-picker input[type="date"]:focus {
            outline: none;
            border-color: #3498db;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>Take Attendance</h2>
            <p>Mark students as present or absent</p>
        </div>

        <?php if ($message): ?>
            <div class="message <?php echo htmlspecialchars($messageType); ?>">
                <?php echo htmlspecialchars($message); ?>
            </div>
        <?php endif; ?>

        <?php if (count($students) > 0): ?>
            <form action="teacher.php" method="POST">
                <div class="date-picker">
                    <label for="attendance_date">Attendance Date:</label>
                    <input type="date" id="attendance_date" name="attendance_date" value="<?php echo date('Y-m-d'); ?>" required>
                </div>

                <table class="attendance-table">
                    <thead>
                        <tr>
                            <th>Roll No</th>
                            <th>Student Name</th>
                            <th style="text-align: center;">Present</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($students as $student): ?>
                            <tr>
                                <td><?php echo htmlspecialchars($student['roll_no']); ?></td>
                                <td><?php echo htmlspecialchars($student['first_name'] . ' ' . $student['last_name']); ?></td>
                                <td class="checkbox-wrapper">
                                    <input type="checkbox" name="attendance[]" value="<?php echo $student['id']; ?>" checked>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>

                <button type="submit" class="btn-submit">Save Attendance</button>
            </form>
        <?php else: ?>
            <div class="message error">No students found. Please register students first.</div>
        <?php endif; ?>

        <div class="nav-links">
            <a href="register.php">Back to Student Registration</a>
        </div>
    </div>
</body>
</html>
