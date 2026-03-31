import React, { useEffect, useState } from "react";
import axios from "axios";

const modules = ["roles", "employees", "projects", "tasks", "notifications"];
const actions = ["view", "create", "edit", "delete"];

const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [name, setName] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [permissions, setPermissions] = useState({});

  // init permissions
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

  // fetch roles
  const fetchRoles = async () => {
    const res = await axios.get("http://localhost:3000/roles");
    setRoles(res.data);
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  // checkbox
  const handleCheckbox = (module, action) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [action]: !prev[module][action],
      },
    }));
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:3000/roles", {
      name,
      permissions,
    });

    setName("");
    setShowForm(false);
    fetchRoles();
  };

  // delete
  const deleteRole = async (id) => {
    await axios.delete(`http://localhost:3000/roles/${id}`);
    fetchRoles();
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Roles</h1>

        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Role
        </button>
      </div>

      {/* 🔥 Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          
          <div className="bg-white p-6 rounded shadow-lg w-[500px] max-h-[80vh] overflow-y-auto">
            
            <h2 className="text-lg font-semibold mb-4">Add Role</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Role Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 mb-4 w-full rounded"
              />

              {modules.map((mod) => (
                <div key={mod} className="mb-3">
                  <h3 className="font-semibold capitalize">{mod}</h3>

                  <div className="flex gap-3 mt-1">
                    {actions.map((act) => (
                      <label key={act} className="flex items-center gap-1 text-sm">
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

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-400 text-white px-4 py-1 rounded"
                >
                  Cancel
                </button>

                <button className="bg-blue-600 text-white px-4 py-1 rounded">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🔥 Roles List */}
      {roles.map((role) => (
        <div
          key={role.id}
          className="bg-white p-4 rounded shadow mb-3 flex justify-between items-start"
        >
          <div>
            <h2 className="font-semibold text-lg">{role.name}</h2>

            <div className="text-sm text-gray-600 mt-1">
              {Object.entries(role.permissions || {}).map(([mod, acts]) => {
                const enabled = Object.entries(acts)
                  .filter(([_, v]) => v)
                  .map(([k]) => k)
                  .join(", ");

                return enabled ? (
                  <p key={mod}>
                    <span className="font-medium capitalize">{mod}:</span> {enabled}
                  </p>
                ) : null;
              })}
            </div>
          </div>

          {/* 🔥 Better Delete Button */}
          <button
            onClick={() => deleteRole(role.id)}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
          >
            Delete
          </button>
        </div>
      ))}

    </div>
  );
};

export default Roles;