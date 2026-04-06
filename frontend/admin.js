const API_URL = "http://localhost:5000/api/admin/issues";

// 🔴 PASTE ADMIN JWT TOKEN HERE
const ADMIN_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NWQwYjFiYTYwZTVlODU3OGMzM2Q1NCIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc2NzcwNTYwNCwiZXhwIjoxNzY3NzkyMDA0fQ.DEw9AJX2glV1DcZhxTUjPtSg-a4oP4vLNCnJBrxlR6A";

async function loadIssues() {
  try {
    const res = await fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${ADMIN_TOKEN}`
      }
    });

    const issues = await res.json();
    const container = document.getElementById("issuesContainer");
    container.innerHTML = "";

    issues.forEach(issue => {
      const div = document.createElement("div");
      div.className = "issue-card";

      div.innerHTML = `
        <h3>${issue.title}</h3>
        <p>${issue.description || ""}</p>
        <p><b>Category:</b> ${issue.category || "N/A"}</p>
        <p class="status">Status: ${issue.status}</p>
        <p><b>Reported by:</b> ${issue.reportedBy?.name}</p>

        ${issue.imageUrl ? `<img src="http://localhost:5000/${issue.imageUrl}" />` : ""}

        <br/>

        <select id="status-${issue._id}">
          <option>Reported</option>
          <option>In Progress</option>
          <option>Fixed</option>
        </select>

        <button onclick="updateStatus('${issue._id}')">Update Status</button>
      `;

      container.appendChild(div);
    });
  } catch (err) {
    alert("Failed to load issues");
    console.error(err);
  }
}

async function updateStatus(issueId) {
  const status = document.getElementById(`status-${issueId}`).value;

  await fetch(`http://localhost:5000/api/admin/issues/${issueId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ADMIN_TOKEN}`
    },
    body: JSON.stringify({ status })
  });

  alert("Status updated");
  loadIssues();
}

loadIssues();
function openMap() {
  document.getElementById("mapModal").style.display = "flex";
console.log("Button clicked");
  // 🔥 important delay
  setTimeout(() => {
    loadHotspots();
  }, 300);
}

function closeMap() {
  document.getElementById("mapModal").style.display = "none";
}

/* HOTSPOT FUNCTION */
async function loadHotspots() {
  const res = await fetch("http://localhost:5000/api/admin/hotspots", {
    headers: { Authorization: `Bearer ${token}` }
  });

  const clusters = await res.json();

  const map = new google.maps.Map(document.getElementById("hotspotMap"), {
    center: { lat: 17.385, lng: 78.4867 },
    zoom: 12,
    mapTypeId: "satellite"
  });

  clusters.forEach(c => {
    const color =
      c.count > 5 ? "red" :
      c.count > 3 ? "orange" :
      "yellow";

    new google.maps.Circle({
      strokeColor: color,
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: color,
      fillOpacity: 0.35,
      map,
      center: { lat: c.lat, lng: c.lng },
      radius: c.count * 50
    });
  });
}