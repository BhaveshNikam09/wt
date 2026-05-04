<?php
// Task 3: Connect PHP with MySQL using PDO
$conn = new PDO("mysql:host=localhost", "root", "");
$conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Task 1 & 2: Auto-create Database and Table invisibly
$conn->exec("CREATE DATABASE IF NOT EXISTS student_db");
$conn->exec("USE student_db");
$conn->exec("CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(50) NOT NULL
)");

// Task 5: Handle Delete Record
if (isset($_GET['delete'])) {
    $conn->prepare("DELETE FROM students WHERE id=?")->execute([$_GET['delete']]);
    header("Location: index.php");
    exit;
}

// Task 5: Fetch single record for Edit form
$editData = [];
if (isset($_GET['edit'])) {
    $stmt = $conn->prepare("SELECT * FROM students WHERE id=?");
    $stmt->execute([$_GET['edit']]);
    if ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        $editData = $row;
    }
}

// Task 4 & 5: Handle Insert or Update Record
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    if (!empty($_POST['id'])) {
        // Update
        $conn->prepare("UPDATE students SET name=?, email=? WHERE id=?")
             ->execute([$_POST['name'], $_POST['email'], $_POST['id']]);
    } else {
        // Insert
        $conn->prepare("INSERT INTO students (name, email) VALUES (?, ?)")
             ->execute([$_POST['name'], $_POST['email']]);
    }
    header("Location: index.php");
    exit;
}

// Fetch all records for the display table
$students = $conn->query("SELECT * FROM students")->fetchAll();
?>
<!DOCTYPE html>
<html>
<head>
    <title>Student App</title>
    <style>
        /* Clean and minimal styling */
        body { font-family: Arial, sans-serif; background: #f4f6f8; color: #333; margin: 0; padding: 20px; }
        .box { max-width: 650px; margin: 0 auto; background: #fff; padding: 25px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h2 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px; margin-top: 0; }
        
        form { display: flex; gap: 10px; margin-bottom: 25px; }
        input { padding: 10px; border: 1px solid #ccc; border-radius: 4px; flex: 1; }
        button { background: #3498db; color: white; border: none; padding: 10px 15px; border-radius: 4px; cursor: pointer; }
        button:hover { background: #2980b9; }
        
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
        th { background: #2c3e50; color: white; }
        
        .action-btn { padding: 6px 10px; color: white; text-decoration: none; border-radius: 4px; font-size: 13px; }
        .edit { background: #f39c12; }
        .delete { background: #e74c3c; }
    </style>
</head>
<body>
    <div class="box">
        <h2>Student Manager</h2>
        
        <!-- Add/Edit Form -->
        <form method="POST">
            <input type="hidden" name="id" value="<?= $editData['id'] ?? '' ?>">
            <input type="text" name="name" placeholder="Full Name" value="<?= $editData['name'] ?? '' ?>" required>
            <input type="email" name="email" placeholder="Email Address" value="<?= $editData['email'] ?? '' ?>" required>
            <button type="submit"><?= $editData ? 'Update' : 'Add' ?></button>
        </form>

        <!-- Display Records -->
        <table>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
            </tr>
            <?php foreach ($students as $row): ?>
            <tr>
                <td><?= $row['id'] ?></td>
                <td><?= htmlspecialchars($row['name']) ?></td>
                <td><?= htmlspecialchars($row['email']) ?></td>
                <td>
                    <a href="?edit=<?= $row['id'] ?>" class="action-btn edit">Edit</a>
                    <a href="?delete=<?= $row['id'] ?>" class="action-btn delete" onclick="return confirm('Delete this record?');">Delete</a>
                </td>
            </tr>
            <?php endforeach; ?>
        </table>
    </div>
</body>
</html>
