document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop form reload

  const role = document.querySelector('input[name="role"]:checked').value;

  if (role === "faculty") {
    window.location.href = "file:///C:/Users/DELL/Desktop/2222/faculty.html";
  } 
  else if (role === "admin") {
    window.location.href = "file:///C:/Users/DELL/Desktop/2222/admin.html";
  }
});