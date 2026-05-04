<?php
require_once 'config.php';

$message = '';
$messageType = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $roll_no = trim($_POST['roll_no'] ?? '');
    $first_name = trim($_POST['first_name'] ?? '');
    $last_name = trim($_POST['last_name'] ?? '');
    $email = trim($_POST['email'] ?? '');

    if (empty($roll_no) || empty($first_name) || empty($last_name) || empty($email)) {
        $message = "Please fill in all fields.";
        $messageType = "error";
    } else {
        try {
            $stmt = $pdo->prepare("INSERT INTO students (roll_no, first_name, last_name, email) VALUES (?, ?, ?, ?)");
            $stmt->execute([$roll_no, $first_name, $last_name, $email]);
            $message = "Registration successful!";
            $messageType = "success";
        } catch (PDOException $e) {
            if ($e->getCode() == 23000) { // Integrity constraint violation
                $message = "A student with this Roll No or Email already exists.";
            } else {
                $message = "Registration failed. Please try again later.";
            }
            $messageType = "error";
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Registration | Attendance System</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>Student Registration</h2>
            <p>Register yourself for the attendance system</p>
        </div>

        <?php if ($message): ?>
            <div class="message <?php echo htmlspecialchars($messageType); ?>">
                <?php echo htmlspecialchars($message); ?>
            </div>
        <?php endif; ?>

        <form action="register.php" method="POST">
            <div class="form-group">
                <label for="roll_no">Roll Number</label>
                <input type="text" id="roll_no" name="roll_no" class="form-control" placeholder="e.g. CS101" required>
            </div>
            
            <div class="form-group">
                <label for="first_name">First Name</label>
                <input type="text" id="first_name" name="first_name" class="form-control" placeholder="John" required>
            </div>

            <div class="form-group">
                <label for="last_name">Last Name</label>
                <input type="text" id="last_name" name="last_name" class="form-control" placeholder="Doe" required>
            </div>

            <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" class="form-control" placeholder="john.doe@example.com" required>
            </div>

            <button type="submit" class="btn-submit">Register Now</button>
        </form>

        <div class="nav-links">
            <a href="teacher.php">Are you a teacher? Take Attendance</a>
        </div>
    </div>
</body>
</html>
