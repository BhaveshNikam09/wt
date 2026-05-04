<?php
session_start();
require_once 'config.php';

$error = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $roll_number = trim($_POST['roll_number']);
    $password = trim($_POST['password']);

    if (empty($roll_number) || empty($password)) {
        $error = "Please enter both roll number and password.";
    } else {
        $stmt = $conn->prepare("SELECT id, name, password FROM students WHERE roll_number = ?");
        if ($stmt) {
            $stmt->bind_param("s", $roll_number);
            $stmt->execute();
            $result = $stmt->get_result();

            if ($result->num_rows == 1) {
                $student = $result->fetch_assoc();
                if (password_verify($password, $student['password'])) {
                    $_SESSION['student_id'] = $student['id'];
                    $_SESSION['student_name'] = $student['name'];
                    $_SESSION['role'] = 'student';
                    
                    header("Location: complaint.php");
                    exit();
                } else {
                    $error = "Invalid roll number or password.";
                }
            } else {
                $error = "Invalid roll number or password.";
            }
            $stmt->close();
        } else {
            $error = "Database error. Please try again later.";
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Login - Campus Care</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Student Login</h1>
            <p>Welcome to the College Complaint Portal</p>
        </div>

        <?php if (!empty($error)): ?>
            <div class="error-message"><?php echo htmlspecialchars($error); ?></div>
        <?php endif; ?>

        <form action="student_login.php" method="POST">
            <div class="form-group">
                <label for="roll_number">Roll Number</label>
                <input type="text" id="roll_number" name="roll_number" class="form-control" placeholder="e.g. 20CS101" required>
            </div>
            
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" class="form-control" placeholder="Enter your password" required>
            </div>

            <button type="submit" class="btn">Sign In</button>
        </form>
        
        <a href="admin_login.php" class="link">Admin Portal</a>
    </div>
</body>
</html>
