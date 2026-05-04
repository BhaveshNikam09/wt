<?php
session_start();
require_once 'config.php';

// Check if student is logged in
if (!isset($_SESSION['student_id']) || $_SESSION['role'] !== 'student') {
    header("Location: student_login.php");
    exit();
}

$message = '';
$messageType = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $title = trim($_POST['title']);
    $description = trim($_POST['description']);
    $student_id = $_SESSION['student_id'];

    if (empty($title) || empty($description)) {
        $message = "Please fill in all fields.";
        $messageType = "error";
    } else {
        $stmt = $conn->prepare("INSERT INTO complaints (student_id, title, description) VALUES (?, ?, ?)");
        if ($stmt) {
            $stmt->bind_param("iss", $student_id, $title, $description);
            if ($stmt->execute()) {
                $message = "Your complaint has been registered successfully.";
                $messageType = "success";
            } else {
                $message = "Error submitting complaint. Please try again.";
                $messageType = "error";
            }
            $stmt->close();
        } else {
            $message = "Database error. Please try again later.";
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
    <title>Register Complaint - Campus Care</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .container { max-width: 600px; }
        .success-message {
            color: var(--success-color);
            background-color: #d1fae5;
            padding: 0.85rem;
            border: 1px solid #a7f3d0;
            border-radius: 6px;
            margin-bottom: 1.5rem;
            font-size: 0.9rem;
            text-align: center;
        }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; text-align: left; }
        .header div h1 { margin-bottom: 0.2rem; }
        .logout-btn { 
            background: transparent; 
            color: var(--error-color); 
            border: 1px solid var(--error-color); 
            padding: 0.5rem 1rem; 
            border-radius: 6px; 
            text-decoration: none;
            font-size: 0.9rem;
            transition: all 0.2s;
        }
        .logout-btn:hover { background: var(--error-color); color: #fff; border-color: var(--error-color); }
        textarea.form-control { resize: vertical; min-height: 120px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div>
                <h1>Register Complaint</h1>
                <p>Welcome, <?php echo htmlspecialchars($_SESSION['student_name']); ?></p>
            </div>
            <a href="logout.php" class="logout-btn">Logout</a>
        </div>

        <?php if (!empty($message)): ?>
            <div class="<?php echo $messageType === 'success' ? 'success-message' : 'error-message'; ?>">
                <?php echo htmlspecialchars($message); ?>
            </div>
        <?php endif; ?>

        <form action="complaint.php" method="POST">
            <div class="form-group">
                <label for="title">Complaint Title</label>
                <input type="text" id="title" name="title" class="form-control" placeholder="Brief summary of the issue" required>
            </div>
            
            <div class="form-group">
                <label for="description">Description</label>
                <textarea id="description" name="description" class="form-control" placeholder="Provide detailed information about your complaint..." required></textarea>
            </div>

            <button type="submit" class="btn">Submit Complaint</button>
        </form>
    </div>
</body>
</html>
