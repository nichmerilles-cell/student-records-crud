
<?php
header("Content-Type: application/json");
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["success" => false, "error" => "Method not allowed"]);
    exit;
}

$name = trim($_POST["name"] ?? "");
$course = trim($_POST["course"] ?? "");
$year_level = (int) ($_POST["year_level"] ?? 0);

if ($name === "" || $course === "" || $year_level < 1 || $year_level > 5) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Invalid student information"]);
    exit;
}

try {
    $stmt = $pdo->prepare(
        "INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)"
    );

    $stmt->execute([$name, $course, $year_level]);

    echo json_encode([
        "success" => true,
        "id" => (int) $pdo->lastInsertId()
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => "Database error"]);
}
?>
