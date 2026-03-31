import React, { useEffect, useState } from "react";
import axios from "axios";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [viewTask, setViewTask] = useState(null);
  const [editTask, setEditTask] = useState(null);

  const [form, setForm] = useState({
    title: "",
    projectId: "",
    assignedTo: "",
    status: "To Do",
  });

  // Fetch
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

  // Input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Project-based team
  const selectedProject = projects.find(
    (p) => p.id == form.projectId
  );

  const teamMembers = employees.filter((emp) =>
    selectedProject?.team?.includes(emp.id)
  );

  // Add
  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:3000/tasks", form);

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

    setShowModal(false);
    fetchData();
  };

  // Update
  const handleUpdate = async (e) => {
    e.preventDefault();

    await axios.put(
      `http://localhost:3000/tasks/${editTask.id}`,
      form
    );

    setEditTask(null);
    setShowModal(false);
    fetchData();
  };

  // Delete
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/tasks/${id}`);
    fetchData();
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Tasks</h1>

        <button
          onClick={() => {
            setForm({
              title: "",
              projectId: "",
              assignedTo: "",
              status: "To Do",
            });
            setEditTask(null);
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Task
        </button>
      </div>

      {/* LIST */}
      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-white shadow p-4 mb-3 rounded flex justify-between items-center"
        >
          <div>
            <h2 className="font-semibold">{task.title}</h2>
            <p className="text-sm text-gray-500">
              Project:{" "}
              {projects.find((p) => p.id == task.projectId)?.name}
            </p>
            <p className="text-sm text-gray-500">
              Assigned:{" "}
              {employees.find((e) => e.id == task.assignedTo)?.name}
            </p>
            <p className="text-sm">
              Status:{" "}
              <span className="font-semibold">{task.status}</span>
            </p>
          </div>

          <div className="flex gap-2">
            {/* VIEW */}
            <button
              onClick={() => setViewTask(task)}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              View
            </button>

            {/* EDIT */}
            <button
              onClick={() => {
                setEditTask(task);
                setForm(task);
                setShowModal(true);
              }}
              className="bg-yellow-400 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            {/* DELETE */}
            <button
              onClick={() => handleDelete(task.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {/* ADD / EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-96 shadow-lg">

            <h2 className="text-xl font-bold mb-4">
              {editTask ? "Edit Task" : "Add Task"}
            </h2>

            <form
              onSubmit={editTask ? handleUpdate : handleSubmit}
              className="flex flex-col gap-3"
            >
              <input
                type="text"
                name="title"
                placeholder="Task Title"
                value={form.title}
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <select
                name="projectId"
                value={form.projectId}
                onChange={handleChange}
                className="border p-2 rounded"
              >
                <option value="">Select Project</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>

              <select
                name="assignedTo"
                value={form.assignedTo}
                onChange={handleChange}
                className="border p-2 rounded"
              >
                <option value="">Assign To</option>
                {teamMembers.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>

             <input
  type="date"
  name="dueDate"
  value={form.dueDate || ""}
  onChange={handleChange}
  className="border p-2 rounded"
/>

              <div className="flex justify-between mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditTask(null);
                  }}
                  className="bg-gray-400 text-white px-3 py-1 rounded"
                >
                  Cancel
                </button>

                <button className="bg-blue-600 text-white px-3 py-1 rounded">
                  {editTask ? "Update" : "Save"}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {viewTask && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-96 shadow-lg">

            <h2 className="text-xl font-bold mb-4">
              Task Details
            </h2>

            <p><strong>Title:</strong> {viewTask.title}</p>
            <p>
              <strong>Project:</strong>{" "}
              {projects.find((p) => p.id == viewTask.projectId)?.name}
            </p>
            <p>
              <strong>Assigned:</strong>{" "}
              {employees.find((e) => e.id == viewTask.assignedTo)?.name}
            </p>
            <p><strong>Status:</strong> {viewTask.status}</p>

            <button
              onClick={() => setViewTask(null)}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

export default Tasks;