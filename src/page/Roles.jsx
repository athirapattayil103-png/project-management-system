import React, { useEffect, useState } from "react";
import axios from "axios";

const modules = ["roles", "employees", "projects", "tasks", "notifications"];
const actions = ["view", "create", "edit", "delete"];

const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [name, setName] = useState("");

  const [permissions, setPermissions] = useState({});

  // initialize permissions
  useEffect(() => {
    const initial = {};
    modules.forEach((mod) => {
      initial[mod] = {
        view: false,
        create: false,
        edit: false,
        delete: false,
      };
    });
    setPermissions(initial);
  }, []);

  // Fetch roles
  const fetchRoles = async () => {
    const res = await axios.get("http://localhost:3000/roles");
    setRoles(res.data);
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  // Handle checkbox
  const handleCheckbox = (module, action) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [action]: !prev[module][action],
      },
    }));
  };

  // Add Role
  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:3000/roles", {
      name,
      permissions,
    });

    setName("");
    fetchRoles();
  };

  // Delete
  const deleteRole = async (id) => {
    await axios.delete(`http://localhost:3000/roles/${id}`);
    fetchRoles();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Roles</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
        <input
          type="text"
          placeholder="Role Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 mb-4 w-full"
        />

        {/* Permissions */}
        {modules.map((mod) => (
          <div key={mod} className="mb-4">
            <h3 className="font-semibold capitalize">{mod}</h3>

            <div className="flex gap-4 mt-1">
              {actions.map((act) => (
                <label key={act} className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={permissions[mod]?.[act] || false}
                    onChange={() => handleCheckbox(mod, act)}
                  />
                  {act}
                </label>
              ))}
            </div>
          </div>
        ))}

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Role
        </button>
      </form>

      {/* List */}
      {roles.map((role) => (
        <div
          key={role.id}
          className="bg-white p-4 rounded shadow mb-3 flex justify-between"
        >
          <div>
            <h2 className="font-semibold">{role.name}</h2>

            <div className="text-sm text-gray-600">
              {Object.entries(role.permissions || {}).map(([mod, acts]) => {
                const enabled = Object.entries(acts)
                  .filter(([_, v]) => v)
                  .map(([k]) => k)
                  .join(", ");

                return enabled ? (
                  <p key={mod}>
                    <b>{mod}:</b> {enabled}
                  </p>
                ) : null;
              })}
            </div>
          </div>

          <button
            onClick={() => deleteRole(role.id)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Roles;