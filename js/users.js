let users = JSON.parse(localStorage.getItem("users")) || [];
let table = document.getElementById("userTable");

function loadUsers() {
  table.innerHTML = "";

  users.forEach((u, index) => {
    table.innerHTML += `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.phone}</td>
        <td>${u.qualification}</td>
        <td>${u.college}</td>
        <td>${u.year}</td>
        <td>${u.date}</td>
        <td>
          <button onclick="editUser(${index})">Edit</button>
          <button onclick="deleteUser(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteUser(index) {
  if (confirm("Delete this record?")) {
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    loadUsers();
  }
}

function editUser(index) {
  let u = users[index];

  u.name = prompt("Edit Name", u.name);
  u.phone = prompt("Edit Phone", u.phone);
  u.qualification = prompt("Edit Qualification", u.qualification);

  localStorage.setItem("users", JSON.stringify(users));
  loadUsers();
}

loadUsers();
