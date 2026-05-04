<?php
require_once 'config.php';

if (isset($_GET['id'])) {
    $id = $_GET['id'];
    
    $stmt = $pdo->prepare("DELETE FROM students WHERE id = :id");
    if ($stmt->execute(['id' => $id])) {
        header("Location: index.php?msg=Record deleted successfully");
        exit();
    } else {
        header("Location: index.php?msg=Failed to delete record");
        exit();
    }
} else {
    header("Location: index.php");
    exit();
}
?>
