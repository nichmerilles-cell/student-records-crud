
<?php
header("Content-Type: application/json");
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["success" => false, "error" => "Method not allowed"]);
    exit;
}

$id = (int) ($_POST["id"] ?? 0);
$name = trim($_POST["name"] ?? "");
$course = trim($_POST["course"] ?? "");
$year_level = (int) ($_POST["year_level"] ?? 0);

if ($id < 1 || $name === "" || $course === "" || $year_level < 1 || $year_level > 5) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Invalid information"]);
    exit;
}

try {
    $stmt = $pdo->prepare(
        "UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?"
    );

    $stmt->execute([$name, $course, $year_level, $id]);

    echo json_encode(["success" => true]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => "Database error"]);
}
?>
