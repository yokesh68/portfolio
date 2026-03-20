const API_URL = "http://localhost:5000/api/tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

// ADD TASK
form.addEventListener("submit", async (e) => {
  e.preventDefault(); // stop page reload

  const title = input.value;

  if (!title) return alert("Enter task");

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: title,
      description: ""
    })
  });

  input.value = "";
  loadTasks();
});

// LOAD TASKS
async function loadTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();

  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.innerText = task.title;
    list.appendChild(li);
  });
}

// LOAD ON START
loadTasks();