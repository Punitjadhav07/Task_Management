// -------------------------------
// Task Management Frontend Script
// -------------------------------

const API_URL = "http://localhost:3000/api/tasks";

// Load tasks when the page loads
window.addEventListener("DOMContentLoaded", loadTasks);

// -------------------------------
// Update Summary Cards
// -------------------------------
function updateSummaryCards(tasks) {
  const summary = { "ICEBOX": 0, "TODO": 0, "IN PROGRESS": 0, "DONE": 0 };

  tasks.forEach(task => {
    if (summary[task.status] !== undefined) summary[task.status]++;
  });

  const progressCards = document.querySelectorAll(".display .progress");
  progressCards.forEach(card => {
    const status = card.querySelector("p:last-child").textContent;
    card.querySelector("p:first-child").textContent = summary[status];
  });
}

// -------------------------------
// Load & Display All Tasks
// -------------------------------
async function loadTasks() {
  try {
    const res = await fetch(API_URL);
    const tasks = await res.json();

    const table = document.querySelector(".task-table");
    table.innerHTML = `
      <div class="task header">
        <div>ID</div>
        <div>Task Title</div>
        <div>Status</div>
        <div>Actions</div>
      </div>
    `;

    tasks.forEach(task => {
      const taskDiv = document.createElement("div");
      taskDiv.classList.add("task");
      taskDiv.innerHTML = `
        <div class="center">${task.id}</div>
        <div class="center">${task.title}</div>
        <div class="center">${task.status}</div>
        <div class="center">
          <button class="editBtn" onclick="editTask(${task.id}, '${task.title}', '${task.status}')">Edit</button>
          <button class="deleteBtn" onclick="deleteTask(${task.id})">Delete</button>
        </div>
      `;
      table.appendChild(taskDiv);
    });

    // Update summary cards after tasks are loaded
    updateSummaryCards(tasks);

  } catch (err) {
    console.error("Error loading tasks:", err);
    alert("⚠️ Could not load tasks. Check if backend is running.");
  }
}

// -------------------------------
// Add New Task (Modal + POST)
// -------------------------------
function addTask() {
  const overlay = document.createElement("div");
  overlay.classList.add("overlay");

  const modal = document.createElement("div");
  modal.classList.add("modal");
  modal.innerHTML = `
    <h2>Add New Task</h2>
    <label>Task Title *</label>
    <input type="text" id="taskTitle" placeholder="Enter task title" />
    <label>Status</label>
    <select id="taskStatus">
      <option value="ICEBOX">ICEBOX</option>
      <option value="TODO">TODO</option>
      <option value="IN PROGRESS">IN PROGRESS</option>
      <option value="DONE">DONE</option>
    </select>
    <div class="modal-buttons">
      <button id="cancelBtn">Cancel</button>
      <button id="saveBtn">Save Task</button>
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  document.getElementById("cancelBtn").onclick = () => overlay.remove();

  document.getElementById("saveBtn").onclick = async () => {
    const title = document.getElementById("taskTitle").value.trim();
    const status = document.getElementById("taskStatus").value;

    if (!title) {
      alert("⚠️ Task title cannot be empty!");
      return;
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, status })
      });

      if (res.ok) {
        overlay.remove();
        loadTasks(); // refresh table & summary
      } else {
        alert("❌ Error adding task!");
      }
    } catch (err) {
      console.error("Add task failed:", err);
    }
  };
}

// -------------------------------
// Delete Task (DELETE request)
// -------------------------------
async function deleteTask(id) {
  if (!confirm("🗑️ Are you sure you want to delete this task?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (res.ok) {
      loadTasks(); // refresh table & summary
    } else {
      alert("❌ Failed to delete task!");
    }
  } catch (err) {
    console.error("Delete failed:", err);
  }
}

// -------------------------------
// Edit Task (Modal + PUT)
// -------------------------------
function editTask(id, oldTitle, oldStatus) {
  const overlay = document.createElement("div");
  overlay.classList.add("overlay");

  const modal = document.createElement("div");
  modal.classList.add("modal");
  modal.innerHTML = `
    <h2>Edit Task</h2>
    <label>Task Title *</label>
    <input type="text" id="taskTitle" value="${oldTitle}" />
    <label>Status</label>
    <select id="taskStatus">
      <option value="ICEBOX">ICEBOX</option>
      <option value="TODO">TODO</option>
      <option value="IN PROGRESS">IN PROGRESS</option>
      <option value="DONE">DONE</option>
    </select>
    <div class="modal-buttons">
      <button id="cancelBtn">Cancel</button>
      <button id="updateBtn">Update Task</button>
    </div>
  `;

  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  document.getElementById("taskStatus").value = oldStatus;
  document.getElementById("cancelBtn").onclick = () => overlay.remove();

  document.getElementById("updateBtn").onclick = async () => {
    const title = document.getElementById("taskTitle").value.trim();
    const status = document.getElementById("taskStatus").value;

    if (!title) {
      alert("⚠️ Task title cannot be empty!");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, status })
      });

      if (res.ok) {
        overlay.remove();
        loadTasks(); // refresh table & summary
      } else {
        alert("❌ Failed to update task!");
      }
    } catch (err) {
      console.error("Update failed:", err);
    }
  };
}