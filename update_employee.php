<?php
include 'db.php';

$id = $_POST['id'];
$name = $_POST['name'];
$designation = $_POST['designation'];
$contact = $_POST['contact'];
$department = $_POST['department'];
$office_location = $_POST['office_location'];

$sql = "UPDATE employees SET name=?, designation=?, contact=?, department=?, office_location=? WHERE id=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sssssi", $name, $designation, $contact, $department, $office_location, $id);
$stmt->execute();
?>
