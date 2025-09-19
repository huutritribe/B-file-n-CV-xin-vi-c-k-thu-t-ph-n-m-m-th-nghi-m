<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $description = $_POST['description'];
    
    try {
        $stmt = $pdo->prepare("INSERT INTO items (name, description) VALUES (?, ?)");
        $stmt->execute([$name, $description]);
        
        header("Location: index.php");
        exit();
    } catch(PDOException $e) {
        die("Error: " . $e->getMessage());
    }
}
?>
