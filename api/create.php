<?php
// Handles adding a new student record
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';   // galing dito ang $pdo

/** @var PDO $pdo */

// POST lang ang tinatanggap
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

// Kunin at linisin ang input
$name       = trim($_POST['name'] ?? '');
$course     = trim($_POST['course'] ?? '');
$year_level = (int) ($_POST['year_level'] ?? 0);

// Validation
$errors = [];
if ($name === '') {
    $errors[] = 'Name is required.';
}
if ($course === '') {
    $errors[] = 'Course is required.';
}
if ($year_level < 1 || $year_level > 5) {   // year 6 = rejected
    $errors[] = 'Year level must be between 1 and 5.';
}

if ($errors) {
    http_response_code(400);
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

// Prepared statement: safe sa O'Brien at SQL injection
try {
    $sql  = 'INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)';
    $stmt = $pdo->prepare($sql);
    $stmt->execute([$name, $course, $year_level]);

    http_response_code(201);
    echo json_encode([
        'success' => true,
        'id'      => (int) $pdo->lastInsertId(),
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Database error.']);
}