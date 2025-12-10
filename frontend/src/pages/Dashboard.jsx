import { useEffect, useState } from "react";
import api from "../api";
import TaskCard from "../components/TaskCard";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });

  const loadTasks = async () => {
    const res = await api.get("tasks/");
    setTasks(res.data);
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Title required!");
    await api.post("tasks/", form);
    setForm({ title: "", description: "" });
    loadTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`tasks/${id}/`);
    loadTasks();
  };

  const updateTask = async (id, data) => {
    await api.put(`tasks/${id}/`, data);
    loadTasks();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="container py-4">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Your Tasks</h2>
        <button className="btn btn-danger rounded-3 px-4" onClick={logout}>
          Logout
        </button>
      </div>

      {/* Add Task Form */}
      <div className="card shadow-sm border-0 p-4 mb-4 rounded-4">
        <form onSubmit={addTask}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Task Title</label>
            <input
              className="form-control rounded-3"
              placeholder="Enter task title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Description</label>
            <textarea
              className="form-control rounded-3"
              placeholder="Describe the task..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            ></textarea>
          </div>

          <button className="btn btn-success rounded-3 px-4">Add Task</button>
        </form>
      </div>

      {/* Task List */}
      {tasks.length === 0 && (
        <p className="text-center text-muted">No tasks yet. Add one!</p>
      )}

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onDelete={deleteTask}
          onUpdate={updateTask}
        />
      ))}
    </div>
  );
}
