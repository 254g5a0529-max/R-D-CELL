<?php
session_start();
if ($_SESSION['role'] != 'admin') {
    header("Location: login.html");
}
?>
<h1>Welcome Admin</h1>
<a href="logout.php">Logout</a>
