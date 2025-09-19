<?php
require_once 'config.php';

if (isset($_GET['id'])) {
    $id = $_GET['id'];
    
    try {
        $stmt = $pdo->prepare("DELETE FROM items WHERE id = ?");
        $stmt->execute([$id]);
    } catch(PDOException $e) {
        die("Error: " . $e->getMessage());
    }
}

header("Location: index.php");
exit();
?>
