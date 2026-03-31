import React, { useEffect, useState } from "react";
import axios from "axios";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [viewProj, setViewProj] = useState(null);
  const [editProj, setEditProj] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    team: [],
  });

  // Fetch
  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:3000/employees");
    setEmployees(res.data);
  };

  const fetchProjects = async () => {
    const res = await axios.get("http://localhost:3000/projects");
    setProjects(res.data);
  };

  useEffect(() => {
    fetchEmployees();
    fetchProjects();
  }, []);

  // Input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Team select
  const handleTeam = (e) => {
    const value = e.target.value;

    setForm((prev) => ({
      ...prev,
      team: prev.team.includes(value)
        ? prev.team.filter((id) => id !== value)
        : [...prev.team, value],
    }));
  };

  // Add
  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:3000/projects", form);

    // 🔔 Notifications
    for (let userId of form.team) {
      await axios.post("http://localhost:3000/notifications", {
        message: "You are assigned to a project",
        userId,
      });
    }

    setForm({ name: "", description: "", team: [] });
    setShowModal(false);
    fetchProjects();
  };

  // Update
  const handleUpdate = async (e) => {
    e.preventDefault();

    await axios.put(
      `http://localhost:3000/projects/${editProj.id}`,
      form
    );

    setEditProj(null);
    setShowModal(false);
    fetchProjects();
  };

  // Delete
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/projects/${id}`);
    fetchProjects();
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Projects</h1>

        <button
          onClick={() => {
            setForm({ name: "", description: "", team: [] });
            setEditProj(null);
            setShowModal(true);
          }}
          className="bg-purple-500 text-white px-4 py-2 rounded"
        >
          + Add Project
        </button>
      </div>

      {/* List */}
      {projects.map((proj) => (
        <div
          key={proj.id}
          className="bg-white shadow p-4 mb-3 rounded flex justify-between items-center"
        >
          <div>
            <h2 className="font-semibold">{proj.name}</h2>
            <p className="text-sm text-gray-500">
              Team:{" "}
              {proj.team
                .map((id) => employees.find((e) => e.id == id)?.name)
                .join(", ")}
            </p>
          </div>

          <div className="flex gap-2">
            {/* VIEW */}
            <button
              onClick={() => setViewProj(proj)}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              View
            </button>

            {/* EDIT */}
            <button
              onClick={() => {
                setEditProj(proj);
                setForm(proj);
                setShowModal(true);
              }}
              className="bg-yellow-400 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            {/* DELETE */}
            <button
              onClick={() => handleDelete(proj.id)}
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
              {editProj ? "Edit Project" : "Add Project"}
            </h2>

            <form
              onSubmit={editProj ? handleUpdate : handleSubmit}
              className="flex flex-col gap-3"
            >
              <input
                type="text"
                name="name"
                placeholder="Project Name"
                value={form.name}
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <input
                type="text"
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <div>
                <p className="mb-1">Select Team:</p>
                {employees.map((emp) => (
                  <label key={emp.id} className="block">
                    <input
                      type="checkbox"
                      value={emp.id}
                      checked={form.team.includes(emp.id)}
                      onChange={handleTeam}
                    />{" "}
                    {emp.name}
                  </label>
                ))}
              </div>

              <div className="flex justify-between mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditProj(null);
                  }}
                  className="bg-gray-400 text-white px-3 py-1 rounded"
                >
                  Cancel
                </button>

                <button className="bg-purple-500 text-white px-3 py-1 rounded">
                  {editProj ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {viewProj && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-96 shadow-lg">

            <h2 className="text-xl font-bold mb-4">
              Project Details
            </h2>

            <p><strong>Name:</strong> {viewProj.name}</p>
            <p><strong>Description:</strong> {viewProj.description}</p>
            <p>
              <strong>Team:</strong>{" "}
              {viewProj.team
                .map((id) => employees.find((e) => e.id == id)?.name)
                .join(", ")}
            </p>

            <button
              onClick={() => setViewProj(null)}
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

export default Projects;