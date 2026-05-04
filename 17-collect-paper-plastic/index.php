<?php
require_once 'db.php';

$message = '';
$messageType = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $location = trim($_POST['location'] ?? '');
    $waste_type = trim($_POST['waste_type'] ?? '');

    if (!empty($location) && !empty($waste_type)) {
        try {
            $stmt = $pdo->prepare("INSERT INTO requests (location, waste_type) VALUES (:location, :waste_type)");
            $stmt->execute([
                ':location' => $location,
                ':waste_type' => $waste_type
            ]);
            $message = "Waste collection request submitted successfully. Concerned authority has been notified.";
            $messageType = "success";
        } catch (PDOException $e) {
            $message = "Error submitting request. Please try again later.";
            $messageType = "error";
        }
    } else {
        $message = "Please fill in all required fields.";
        $messageType = "error";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Report Waste | EcoCollect</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1>EcoCollect Management</h1>
    </header>
    <nav>
        <a href="index.php">Report Waste</a>
        <a href="authority.php">Authority Dashboard</a>
    </nav>
    <main>
        <div class="card">
            <h2>Report Waste for Collection</h2>
            
            <?php if ($message): ?>
                <div class="message <?php echo htmlspecialchars($messageType); ?>">
                    <?php echo htmlspecialchars($message); ?>
                </div>
            <?php endif; ?>

            <form action="index.php" method="POST">
                <div class="form-group">
                    <label for="location">Location (Address/Landmark):</label>
                    <input type="text" id="location" name="location" required placeholder="Enter exact location...">
                </div>
                
                <div class="form-group">
                    <label for="waste_type">Waste Type:</label>
                    <select id="waste_type" name="waste_type" required>
                        <option value="">Select Type</option>
                        <option value="Plastic">Plastic</option>
                        <option value="Paper">Paper</option>
                        <option value="Glass">Glass</option>
                        <option value="E-Waste">E-Waste</option>
                        <option value="Organic">Organic</option>
                        <option value="Mixed">Mixed/Other</option>
                    </select>
                </div>
                
                <button type="submit" class="btn">Submit Request</button>
            </form>
        </div>
    </main>
</body>
</html>
