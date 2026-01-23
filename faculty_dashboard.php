<?php
session_start();
if ($_SESSION['role'] != 'faculty') {
    header("Location: login.html");
}
?>
<h1>Welcome Faculty</h1>
<a href="logout.php">Logout</a>
