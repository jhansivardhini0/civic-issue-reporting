const API = "http://localhost:5000/api";
const loginType = localStorage.getItem("loginType");

// Change title dynamically
document.getElementById("loginTitle").innerText =
  loginType === "admin"
    ? "Officer / Admin Login"
    : "Citizen Login";

async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (!res.ok) {
    document.getElementById("loginError").innerText =
      "Invalid credentials. Forgot password?";
    return;
  }

  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  if (data.user.role === "admin")
    window.location.href = "admin.html";
  else
    window.location.href = "citizen.html";
}
localStorage.setItem("user", JSON.stringify(data.user));
