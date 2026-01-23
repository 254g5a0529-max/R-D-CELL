<?php
session_start();
include "db.php";

$email = $_POST['email'];
$password = $_POST['password'];
$role = $_POST['role'];

$sql = "SELECT * FROM users 
        WHERE (email=? OR employee_id=?) AND role=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $email, $email, $role);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows == 1) {
    $user = $result->fetch_assoc();

    if (password_verify($password, $user['password'])) {

        $_SESSION['user_id'] = $user['id'];
        $_SESSION['role'] = $user['role'];

        if ($role == "admin") {
            header("Location: admin_dashboard.php");
        } else {
            header("Location: faculty_dashboard.php");
        }
    } else {
        echo "Invalid Password";
    }
} else {
    echo "User Not Found";
}
?>
