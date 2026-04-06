const token = localStorage.getItem("token");

if (!token) window.location.href = "login.html";

/* =========================
   LOAD PROFILE FROM BACKEND
========================= */
async function loadProfile() {
  try {
    const res = await fetch("http://localhost:5000/api/auth/profile", {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();
    const user = data.user;

    if (!user) return;

    document.getElementById("profileName").innerText = user.name;
    document.getElementById("profileEmail").innerText = user.email;
    document.getElementById("userName").innerText = user.name;

    const img = document.getElementById("profileImage");

    if (user.profileImage) {
      img.src = `http://localhost:5000/${user.profileImage}`;
    } else {
      img.src = "images/default-avatar.png";
    }

  } catch (error) {
    console.log("Profile load error:", error);
  }
}

/* =========================
   LOGOUT
========================= */
function logout() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.clear();
    window.location.href = "index.html";
  }
}

/* =========================
   USE LOCATION
========================= */
function useLocation() {
  navigator.geolocation.getCurrentPosition(pos => {
    document.getElementById("mapPreview").innerText =
      `Lat: ${pos.coords.latitude}, Lng: ${pos.coords.longitude}`;
  });
}

/* =========================
   REPORT ISSUE
========================= */
async function reportIssue() {
  navigator.geolocation.getCurrentPosition(async pos => {

    const form = new FormData();
    form.append("title", title.value);
    form.append("category", category.value);
    form.append("description", description.value);
    
    form.append("latitude", pos.coords.latitude);
    form.append("longitude", pos.coords.longitude);

    if (image.files[0]) {
      form.append("image", image.files[0]);
    }

    await fetch("http://localhost:5000/api/issues/report", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: form
    });

    alert("Issue reported successfully");
    loadMyIssues();
  });
}

/* =========================
   LOAD MY ISSUES
========================= */
async function loadMyIssues() {
  const res = await fetch("http://localhost:5000/api/issues/my", {
    headers: { Authorization: `Bearer ${token}` }
  });

  const issues = await res.json();
  const list = document.getElementById("issuesList");
  list.innerHTML = "";

  if (!issues.length) {
    list.innerHTML = "<p>No issues reported yet.</p>";
    return;
  }

  issues.forEach(issue => {
    list.innerHTML += `
      <div class="issue-item">
        <h4>${issue.title}</h4>

        <span class="issue-status">${issue.status}</span>
      </div>
    `;
  });
}

/* =========================
   INITIAL LOAD
========================= */
loadProfile();
loadMyIssues();