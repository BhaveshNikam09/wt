<?php
require_once 'db.php';

$complaints = [];
try {
    $stmt = $pdo->query("SELECT * FROM complaints ORDER BY submitted_at DESC");
    $complaints = $stmt->fetchAll(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    die("Error fetching complaints: " . $e->getMessage());
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Complaint Dashboard | Civic Services</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container dashboard-container">
    <div class="header-section">
        <h1>Complaint Dashboard</h1>
        <p>Recent complaints submitted by citizens</p>
    </div>

    <div style="overflow-x: auto;">
        <table class="complaints-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Date</th>
                    <th>Citizen Name</th>
                    <th>Organization</th>
                    <th>Category</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <?php if (count($complaints) > 0): ?>
                    <?php foreach ($complaints as $c): ?>
                        <tr>
                            <td>#<?php echo htmlspecialchars($c['id']); ?></td>
                            <td><?php echo htmlspecialchars(date('M d, Y', strtotime($c['submitted_at']))); ?></td>
                            <td><?php echo htmlspecialchars($c['full_name']); ?></td>
                            <td><?php echo htmlspecialchars($c['organization']); ?></td>
                            <td><?php echo htmlspecialchars($c['department']); ?></td>
                            <td>
                                <span class="status-badge <?php echo strtolower($c['status']) == 'resolved' ? 'resolved' : ''; ?>">
                                    <?php echo htmlspecialchars($c['status']); ?>
                                </span>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                <?php else: ?>
                    <tr>
                        <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 30px;">
                            No complaints registered yet.
                        </td>
                    </tr>
                <?php endif; ?>
            </tbody>
        </table>
    </div>

    <div style="margin-top: 30px; text-align: center;">
        <a href="index.php" class="btn-submit" style="display: inline-block; width: auto; padding: 10px 24px; text-decoration: none;">&larr; Back to Form</a>
    </div>
</div>

</body>
</html>
