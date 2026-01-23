const facultyId = localStorage.getItem("faculty_id");

if (!facultyId) {
  window.location.href = "login.html";
}

fetch(http://localhost:3000/faculty/dashboard/${facultyId})
  .then(res => res.json())
  .then(data => {

    document.getElementById("welcome").innerText =
      "Welcome " + data.profile.name;

    document.getElementById("total").innerText =
      data.publications.length;

    let journals = data.publications.filter(p => p.type === "Journal").length;
    let conferences = data.publications.filter(p => p.type === "Conference").length;

    document.getElementById("journals").innerText = journals;
    document.getElementById("conferences").innerText = conferences;

    const table = document.getElementById("pubTable");
    table.innerHTML = "";

    data.publications.forEach(p => {
      table.innerHTML += `
        <tr>
          <td>${p.title}</td>
          <td>${p.year}</td>
          <td>${p.type}</td>
          <td>${p.status}</td>
          <td>
            <button onclick="deletePub(${p.publication_id})">Delete</button>
          </td>
        </tr>
      `;
    });
  });

function showAddForm() {
  document.getElementById("addForm").style.display = "block";
}

function addPublication() {
  fetch("http://localhost:3000/publications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      faculty_id: facultyId,
      title: document.getElementById("title").value,
      year: document.getElementById("year").value,
      type: document.getElementById("type").value,
      journal_name: "",
      status: "Pending"
    })
  }).then(() => location.reload());
}

function deletePub(id) {
  fetch(http://localhost:3000/publications/${id}, {
    method: "DELETE"
  }).then(() => location.reload());
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}