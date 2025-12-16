let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

function submitComplaint() {
  const name = document.getElementById("name").value;
  const category = document.getElementById("category").value;
  const text = document.getElementById("complaint").value;

  const newComplaint = {
    id: Date.now(),
    name,
    category,
    text,
    status: "Pending"
  };

  complaints.push(newComplaint);
  localStorage.setItem("complaints", JSON.stringify(complaints));
  alert("Complaint Submitted!");
  displayComplaints();
}

function displayComplaints() {
  const list = document.getElementById("complaintList");
  if (!list) return;

  list.innerHTML = "";
  complaints.forEach(c => {
    const li = document.createElement("li");
    li.innerHTML = `
      <b>${c.name}</b> (${c.category})<br>
      ${c.text}<br>
      Status: <b>${c.status}</b>
    `;
    list.appendChild(li);
  });
}

function adminView() {
  const list = document.getElementById("adminList");
  if (!list) return;

  list.innerHTML = "";
  complaints.forEach(c => {
    const li = document.createElement("li");
    li.innerHTML = `
      <b>${c.name}</b> - ${c.text}<br>
      Status: ${c.status}
      <select onchange="updateStatus(${c.id}, this.value)">
        <option>Pending</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>
    `;
    list.appendChild(li);
  });
}

function updateStatus(id, status) {
  complaints = complaints.map(c =>
    c.id === id ? { ...c, status } : c
  );
  localStorage.setItem("complaints", JSON.stringify(complaints));
  adminView();
}

displayComplaints();
adminView();
