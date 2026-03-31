import React, { useEffect, useState } from "react";
import axios from "axios";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    team: [],
  });

  // Fetch employees
  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:3000/employees");
    setEmployees(res.data);
  };

  // Fetch projects
  const fetchProjects = async () => {
    const res = await axios.get("http://localhost:3000/projects");
    setProjects(res.data);
  };

  useEffect(() => {
    fetchEmployees();
    fetchProjects();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle team select
  const handleTeam = (e) => {
    const value = e.target.value;

    setForm((prev) => ({
      ...prev,
      team: prev.team.includes(value)
        ? prev.team.filter((id) => id !== value)
        : [...prev.team, value],
    }));
  };

  // Add project
 const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await axios.post("http://localhost:3000/projects", form);

  // 🔔 Notify all team members
  for (let userId of form.team) {
    await axios.post("http://localhost:3000/notifications", {
      message: "You are assigned to a project",
      userId,
    });
  }

  setForm({
    name: "",
    description: "",
    team: [],
  });

  fetchProjects();
};

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Projects</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <input
          type="text"
          name="name"
          placeholder="Project Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 mr-2"
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border p-2 mr-2"
        />

        <div className="my-2">
          <p>Select Team:</p>
          {employees.map((emp) => (
            <label key={emp.id} className="mr-3">
              <input
                type="checkbox"
                value={emp.id}
                onChange={handleTeam}
              />
              {emp.name}
            </label>
          ))}
        </div>

        <button className="bg-purple-500 text-white px-4 py-2 rounded">
          Add Project
        </button>
      </form>

      {/* List */}
      {projects.map((proj) => (
        <div key={proj.id} className="border p-3 mb-2">
          <h2>{proj.name}</h2>
          <p>{proj.description}</p>
<p>
  Team:{" "}
  {proj.team
    .map((id) => employees.find((e) => e.id == id)?.name)
    .join(", ")}
</p>        </div>
      ))}
    </div>
  );
};

export default Projects;