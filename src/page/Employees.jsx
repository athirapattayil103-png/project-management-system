import React, { useEffect, useState } from "react";
import axios from "axios";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [roles, setRoles] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    roleId: "",
  });

  // Fetch roles
  const fetchRoles = async () => {
    const res = await axios.get("http://localhost:3000/roles");
    setRoles(res.data);
  };

  // Fetch employees
  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:3000/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchRoles();
    fetchEmployees();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Add employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:3000/employees", form);

    setForm({
      name: "",
      email: "",
      roleId: "",
    });

    fetchEmployees();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Employees</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 mr-2"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 mr-2"
        />

        <select
          name="roleId"
          value={form.roleId}
          onChange={handleChange}
          className="border p-2 mr-2"
        >
          <option value="">Select Role</option>
          {roles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>

        <button className="bg-green-500 text-white px-4 py-2 rounded">
          Add Employee
        </button>
      </form>

      {/* List */}
      {employees.map((emp) => (
        <div key={emp.id} className="border p-3 mb-2">
          <h2>{emp.name}</h2>
          <p>{emp.email}</p>
<p>
  Role:{" "}
  {roles.find((r) => r.id == emp.roleId)?.name || "No Role"}
</p>
        </div>
      ))}
    </div>
  );
};

export default Employees;