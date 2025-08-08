<?php
include 'db.php';

$name = $_POST['name'];
$designation = $_POST['designation'];
$contact = $_POST['contact'];
$department = $_POST['department'];
$office_location = $_POST['office_location'];

$sql = "INSERT INTO employees (name, designation, contact, department, office_location)
        VALUES (?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sssss", $name, $designation, $contact, $department, $office_location);
$stmt->execute();
