import { useState, useEffect } from "react";
import axios from "axios";
function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  }, []);
  const addTask = async (e) => {
    e.preventDefault();
    if (!task) return;
    try {
      const res = await axios.post("http://localhost:5000/api/tasks", {
        title: task,
      });
      setTasks([...tasks, res.data]); 
      setTask(""); 
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div>
      <h1>Tasks</h1>
      {/* ✅ Input form */}
      <form onSubmit={addTask}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a new task"
        />
        <button type="submit">Add Task</button>
      </form>
      {/* ✅ Display tasks */}
      {tasks.map((t) => (
        <p key={t._id}>{t.title}</p>
      ))}
    </div>
  );
}
export default App;