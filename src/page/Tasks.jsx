import React, { useEffect, useState } from "react";
import axios from "axios";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    title: "",
    projectId: "",
    assignedTo: "",
    status: "To Do",
  });

  // Fetch data
  const fetchData = async () => {
    const t = await axios.get("http://localhost:3000/tasks");
    const p = await axios.get("http://localhost:3000/projects");
    const e = await axios.get("http://localhost:3000/employees");

    setTasks(t.data);
    setProjects(p.data);
    setEmployees(e.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Filter employees based on selected project
  const selectedProject = projects.find(
    (p) => p.id == form.projectId
  );

  const teamMembers = employees.filter((emp) =>
    selectedProject?.team?.includes(emp.id)
  );

  // Submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await axios.post("http://localhost:3000/tasks", form);

  // 🔔 Create notification
  await axios.post("http://localhost:3000/notifications", {
    message: "New Task Assigned",
    userId: form.assignedTo,
  });

  setForm({
    title: "",
    projectId: "",
    assignedTo: "",
    status: "To Do",
  });

  fetchData();
};

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tasks</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 mr-2"
        />

        {/* Project Dropdown */}
        <select
          name="projectId"
          value={form.projectId}
          onChange={handleChange}
          className="border p-2 mr-2"
        >
          <option value="">Select Project</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        {/* Employee Dropdown (filtered) */}
        <select
          name="assignedTo"
          value={form.assignedTo}
          onChange={handleChange}
          className="border p-2 mr-2"
        >
          <option value="">Assign To</option>
          {teamMembers.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.name}
            </option>
          ))}
        </select>

        {/* Status */}
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border p-2 mr-2"
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Task
        </button>
      </form>

      {/* List */}
      {tasks.map((task) => (
        <div key={task.id} className="border p-3 mb-2">
          <h2>{task.title}</h2>
          <p>
            Project:{" "}
            {projects.find((p) => p.id == task.projectId)?.name}
          </p>
          <p>
            Assigned:{" "}
            {employees.find((e) => e.id == task.assignedTo)?.name}
          </p>
          <p>Status: {task.status}</p>
        </div>
      ))}
    </div>
  );
};

export default Tasks;