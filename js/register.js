document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const user = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      address: document.getElementById("address").value,
      qualification: document.getElementById("qualification").value,
      college: document.getElementById("college").value,
      year: document.getElementById("year").value,
      date: new Date().toLocaleDateString(),
    };

    if (!/^\d{10}$/.test(user.phone)) {
      alert("Phone number must be 10 digits");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("✅ Registration Successful!");
    window.location.href = "users.html";
  });
