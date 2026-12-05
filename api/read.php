
<?php
header("Content-Type: application/json");
require_once "db.php";

try {
    $stmt = $pdo->query("SELECT * FROM students ORDER BY id DESC");
    $students = $stmt->fetchAll();

    echo json_encode([
        "success" => true,
        "students" => $students
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => "Database error"]);
}
?>
