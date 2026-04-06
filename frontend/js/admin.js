const user = JSON.parse(localStorage.getItem("user"));

if (user) {
  document.getElementById("aName").innerText = user.name;
  document.getElementById("aEmail").innerText = user.email;

  const roleBadge = document.getElementById("aRole");
  roleBadge.innerText = "Administrator";
  roleBadge.classList.add("role-admin");
}

const token = localStorage.getItem("token");
if (!token) window.location.href = "login.html";

/* LOGOUT CONFIRMATION */
function confirmLogout() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.clear();
    window.location.href = "index.html";
  }
}

/* NORMALIZE CATEGORY */
function normalizeCategory(category) {
  if (!category) return "Others";
  return category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
}

let chart;

/* LOAD ISSUES */
async function loadIssues() {
  const res = await fetch("http://localhost:5000/api/admin/issues", {
    headers: { Authorization: `Bearer ${token}` }
  });
  const issues = await res.json();

  renderAnalytics(issues);
  renderIssues(issues);
}

/* ANALYTICS */
function renderAnalytics(issues) {
  document.getElementById("totalCount").innerText = issues.length;
  document.getElementById("reportedCount").innerText =
    issues.filter(i => i.status === "Reported").length;
  document.getElementById("progressCount").innerText =
    issues.filter(i => i.status === "In Progress").length;
  document.getElementById("fixedCount").innerText =
    issues.filter(i => i.status === "Fixed").length;

  const ctx = document.getElementById("statusChart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Reported", "In Progress", "Fixed"],
      datasets: [{
        label: "Issues",
        data: [
          issues.filter(i => i.status === "Reported").length,
          issues.filter(i => i.status === "In Progress").length,
          issues.filter(i => i.status === "Fixed").length
        ],
        backgroundColor: ["#fde68a", "#bfdbfe", "#bbf7d0"]
      }]
    }
  });
}

/* RENDER ISSUES */
function renderIssues(issues) {
  const container = document.getElementById("issuesByCategory");
  container.innerHTML = "";

  const grouped = {};
  issues.forEach(issue => {
    const cat = normalizeCategory(issue.category);
    grouped[cat] = grouped[cat] || [];
    grouped[cat].push(issue);
  });

  for (const cat in grouped) {
    const block = document.createElement("div");
    block.className = "category-block";
    block.innerHTML = `<h3 class="category-title">${cat}</h3>`;

    grouped[cat].forEach(issue => {
      block.innerHTML += `
        <div class="issue-card">
          <div class="issue-header">
            <h4>${issue.title}</h4>
            <span class="issue-status status-${issue.status}">
              ${issue.status}
            </span>
          </div>

          <p><b>Reported by:</b> ${issue.reportedBy?.name}</p>

          <div class="issue-actions">
            <select onchange="updateIssue('${issue._id}', this.value, null)">
              <option ${issue.status === "Reported" ? "selected" : ""}>Reported</option>
              <option ${issue.status === "In Progress" ? "selected" : ""}>In Progress</option>
              <option ${issue.status === "Fixed" ? "selected" : ""}>Fixed</option>
            </select>

            <select onchange="updateIssue('${issue._id}', null, this.value)">
              <option ${issue.priority === "Low" ? "selected" : ""}>Low</option>
              <option ${issue.priority === "Medium" ? "selected" : ""}>Medium</option>
              <option ${issue.priority === "High" ? "selected" : ""}>High</option>
            </select>

            <a target="_blank"
              href="https://www.google.com/maps?q=${issue.location.latitude},${issue.location.longitude}">
              View Map
            </a>
          </div>
        </div>
      `;
    });

    container.appendChild(block);
  }
}

/* UPDATE ISSUE */
async function updateIssue(id, status, priority) {
  const body = {};
  if (status) body.status = status;
  if (priority) body.priority = priority;

  await fetch(`http://localhost:5000/api/admin/issues/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(body)
  });

  loadIssues();
}

loadIssues();
