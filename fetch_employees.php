<?php
include 'db.php';

$search = $_GET['search'] ?? '';
$location = $_GET['location'] ?? '';

$sql = "SELECT * FROM employees WHERE 
        (name LIKE ? OR department LIKE ?) 
        AND (? = '' OR office_location = ?)";

$stmt = $conn->prepare($sql);
$searchTerm = "%$search%";
$stmt->bind_param("ssss", $searchTerm, $searchTerm, $location, $location);
$stmt->execute();
$result = $stmt->get_result();

$employees = array();
while($row = $result->fetch_assoc()) {
    $employees[] = $row;
}
echo json_encode($employees);
