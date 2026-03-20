const API_URL = 'http://localhost:5000/api/tasks';

async function addTasks() {
    const response = await fetch(API_URL);
    const tasks = await response.json();
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
        <span class="${task.completed ? 'completed' : ''}">${task.title}</span>
        <button onclick="toggleTask('${task._id}', ${!task.completed})">${task.completed ? 'Undo' : 'Complete'}</button>
        <button onclick="deleteTask('${task._id}')">Delete</button>
        `;
        taskList.appendChild(li);
    });
}


async function addTask() {
    const input = document.getElementById('new-task');
    const title = input.value.trim();

    if (!title) return alert("Enter a task!");

    await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({title})
    });
    input.value = '';
    loadTasks();
}

async function toggleTask(id, completed) {
    await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({completed})
    });
    loadTasks();
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, {method: 'DELETE'});
    loadTasks();
}

loadTasks();
displayTasks();