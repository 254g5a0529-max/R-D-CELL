<?php
$conn = new mysqli("localhost", "root", "", "rd_cell");
if ($conn->connect_error) {
    die("Database connection failed");
}
?>
