<?php
session_start();
require_once 'config.php';

// Check if admin is logged in
if (!isset($_SESSION['admin_id']) || $_SESSION['role'] !== 'admin') {
    header("Location: admin_login.php");
    exit();
}

// Fetch all complaints with student details
$query = "SELECT c.id, c.title, c.description, c.status, c.created_at, s.roll_number, s.name 
          FROM complaints c 
          JOIN students s ON c.student_id = s.id 
          ORDER BY c.created_at DESC";
$result = $conn->query($query);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - Campus Care</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .container { max-width: 900px; padding: 2.5rem; }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; text-align: left; }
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
        
        table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
        th, td { padding: 1rem; text-align: left; border-bottom: 1px solid var(--border-color); }
        th { background-color: #f9fafb; font-weight: 600; color: var(--text-secondary); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; }
        td { font-size: 0.95rem; vertical-align: top; }
        
        .status { padding: 0.3rem 0.8rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 500; display: inline-block; }
        .status-pending { background-color: #fef3c7; color: #d97706; }
        .status-progress { background-color: #e0e7ff; color: #4f46e5; }
        .status-resolved { background-color: #d1fae5; color: #059669; }
        
        .desc { max-width: 300px; color: var(--text-secondary); font-size: 0.9rem; line-height: 1.5; margin-top: 0.4rem; }
        .no-records { text-align: center; padding: 3rem; color: var(--text-secondary); }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div>
                <h1>Complaints Dashboard</h1>
                <p>Overview of all registered student complaints</p>
            </div>
            <a href="logout.php" class="logout-btn">Logout</a>
        </div>

        <div style="overflow-x: auto;">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Student</th>
                        <th>Complaint Details</th>
                        <th>Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if ($result && $result->num_rows > 0): ?>
                        <?php while($row = $result->fetch_assoc()): ?>
                            <tr>
                                <td>#<?php echo htmlspecialchars($row['id']); ?></td>
                                <td>
                                    <strong><?php echo htmlspecialchars($row['name']); ?></strong><br>
                                    <span style="color: var(--text-secondary); font-size: 0.85rem;"><?php echo htmlspecialchars($row['roll_number']); ?></span>
                                </td>
                                <td>
                                    <strong><?php echo htmlspecialchars($row['title']); ?></strong>
                                    <div class="desc"><?php echo htmlspecialchars($row['description']); ?></div>
                                </td>
                                <td style="white-space: nowrap; font-size: 0.85rem; color: var(--text-secondary);">
                                    <?php echo date('M d, Y H:i', strtotime($row['created_at'])); ?>
                                </td>
                                <td>
                                    <?php 
                                        $statusClass = 'status-pending';
                                        if ($row['status'] == 'In Progress') $statusClass = 'status-progress';
                                        elseif ($row['status'] == 'Resolved') $statusClass = 'status-resolved';
                                    ?>
                                    <span class="status <?php echo $statusClass; ?>"><?php echo htmlspecialchars($row['status']); ?></span>
                                </td>
                            </tr>
                        <?php endwhile; ?>
                    <?php else: ?>
                        <tr>
                            <td colspan="5" class="no-records">No complaints found.</td>
                        </tr>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>
