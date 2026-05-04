<?php
require_once 'db.php';

$message = '';
$msgType = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $fullName = trim($_POST['full_name'] ?? '');
    $email = trim($_POST['email_address'] ?? '');
    $organization = trim($_POST['organization'] ?? '');
    $department = trim($_POST['department'] ?? '');
    $complaintDetails = trim($_POST['complaint_details'] ?? '');

    if (!empty($fullName) && !empty($email) && !empty($organization) && !empty($department) && !empty($complaintDetails)) {
        try {
            $stmt = $pdo->prepare("INSERT INTO complaints (full_name, email_address, organization, department, complaint_details) VALUES (?, ?, ?, ?, ?)");
            if ($stmt->execute([$fullName, $email, $organization, $department, $complaintDetails])) {
                $message = "Your complaint has been successfully registered.";
                $msgType = "success";
            } else {
                $message = "Something went wrong. Please try again.";
                $msgType = "error";
            }
        } catch (PDOException $e) {
            $message = "Error registering complaint. " . $e->getMessage();
            $msgType = "error";
        }
    } else {
        $message = "All fields are required to process the complaint.";
        $msgType = "error";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Submit a Complaint | Civic Services</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
    <div class="header-section">
        <h1>Register a Complaint</h1>
        <p>Report issues related to municipal and institutional services</p>
    </div>

    <?php if (!empty($message)): ?>
        <div class="alert alert-<?php echo $msgType; ?>">
            <?php echo htmlspecialchars($message); ?>
        </div>
    <?php endif; ?>

    <form action="index.php" method="POST">
        <div class="form-group">
            <label for="full_name">Full Name</label>
            <input type="text" id="full_name" name="full_name" class="form-control" placeholder="e.g. Rahul Sharma" required>
        </div>

        <div class="form-group">
            <label for="email_address">Email Address</label>
            <input type="email" id="email_address" name="email_address" class="form-control" placeholder="your@email.com" required>
        </div>

        <div class="form-group">
            <label for="organization">Organization / Institution</label>
            <select id="organization" name="organization" class="form-control" required>
                <option value="" disabled selected>Select an organization</option>
                <option value="Pune Municipal Corporation (PMC)">Pune Municipal Corporation (PMC)</option>
                <option value="Pune Mahanagar Parivahan Mahamandal (PMPML)">Pune Mahanagar Parivahan (PMPML)</option>
                <option value="Electricity Board (MSEDCL)">Electricity Board (MSEDCL)</option>
                <option value="Water Supply Department">Water Supply Department</option>
                <option value="Other Institution">Other Institution</option>
            </select>
        </div>

        <div class="form-group">
            <label for="department">Service Category</label>
            <input type="text" id="department" name="department" class="form-control" placeholder="e.g. Transport, Sanitation, Billing" required>
        </div>

        <div class="form-group">
            <label for="complaint_details">Complaint Details</label>
            <textarea id="complaint_details" name="complaint_details" class="form-control" placeholder="Please describe the issue in detail..." required></textarea>
        </div>

        <button type="submit" class="btn-submit">Submit Complaint</button>
    </form>

    <a href="view.php" class="footer-link">View Filed Complaints &rarr;</a>
</div>

</body>
</html>
