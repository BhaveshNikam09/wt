<?php
require_once 'db.php';

$message = '';
$messageType = '';

// Handle mark as collected action
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'collect') {
    $request_id = $_POST['request_id'] ?? 0;
    
    if ($request_id) {
        try {
            $stmt = $pdo->prepare("UPDATE requests SET status = 'Collected' WHERE id = :id");
            $stmt->execute([':id' => $request_id]);
            $message = "Request #$request_id marked as collected successfully.";
            $messageType = "success";
        } catch (PDOException $e) {
            $message = "Error updating request.";
            $messageType = "error";
        }
    }
}

// Handle delete action
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'delete') {
    $request_id = $_POST['request_id'] ?? 0;
    
    if ($request_id) {
        try {
            $stmt = $pdo->prepare("DELETE FROM requests WHERE id = :id");
            $stmt->execute([':id' => $request_id]);
            $message = "Request #$request_id deleted successfully.";
            $messageType = "success";
        } catch (PDOException $e) {
            $message = "Error deleting request.";
            $messageType = "error";
        }
    }
}

// Fetch all requests
try {
    $stmt = $pdo->query("SELECT * FROM requests ORDER BY created_at DESC");
    $requests = $stmt->fetchAll(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    $requests = [];
    $message = "Error fetching requests.";
    $messageType = "error";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Authority Dashboard | EcoCollect</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .btn-danger { background-color: #dc3545; }
        .btn-danger:hover { background-color: #c82333; }
        .action-buttons { display: flex; gap: 8px; flex-wrap: wrap; }
    </style>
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
        <div class="table-container">
            <?php if ($message): ?>
                <div style="margin: 20px;" class="message <?php echo htmlspecialchars($messageType); ?>">
                    <?php echo htmlspecialchars($message); ?>
                </div>
            <?php endif; ?>

            <div style="padding: 20px; border-bottom: 1px solid #e9ecef;">
                <h2 style="color: #1e5631; font-size: 1.25rem;">Collection Requests Dashboard</h2>
            </div>

            <?php if (count($requests) > 0): ?>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Location</th>
                            <th>Waste Type</th>
                            <th>Date Reported</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($requests as $req): ?>
                            <tr>
                                <td>#<?php echo htmlspecialchars($req['id']); ?></td>
                                <td><?php echo htmlspecialchars($req['location']); ?></td>
                                <td><?php echo htmlspecialchars($req['waste_type']); ?></td>
                                <td><?php echo date('M d, Y h:i A', strtotime($req['created_at'])); ?></td>
                                <td>
                                    <?php if ($req['status'] === 'Pending'): ?>
                                        <span class="status-badge status-pending">Pending</span>
                                    <?php else: ?>
                                        <span class="status-badge status-collected">Collected</span>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <div class="action-buttons">
                                        <?php if ($req['status'] === 'Pending'): ?>
                                            <form action="authority.php" method="POST" style="margin: 0;">
                                                <input type="hidden" name="action" value="collect">
                                                <input type="hidden" name="request_id" value="<?php echo $req['id']; ?>">
                                                <button type="submit" class="btn btn-small">Mark Collected</button>
                                            </form>
                                        <?php endif; ?>
                                        <form action="authority.php" method="POST" style="margin: 0;" onsubmit="return confirm('Are you sure you want to delete this request?');">
                                            <input type="hidden" name="action" value="delete">
                                            <input type="hidden" name="request_id" value="<?php echo $req['id']; ?>">
                                            <button type="submit" class="btn btn-small btn-danger">Delete</button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            <?php else: ?>
                <div class="empty-state">
                    <h3>No requests found.</h3>
                    <p style="margin-top: 10px;">When users report waste, it will appear here.</p>
                </div>
            <?php endif; ?>
        </div>
    </main>
</body>
</html>
