import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

const AdminLayout = () => {
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <div className="w-60 bg-gray-900 text-white p-4 flex flex-col shadow-lg">
        
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        <ul className="space-y-2 flex-1">
          <li><NavLink to="roles" className={({isActive}) => `block px-3 py-2 rounded ${isActive ? "bg-blue-500" : "hover:bg-gray-700"}`}>Roles</NavLink></li>
          <li><NavLink to="employees" className={({isActive}) => `block px-3 py-2 rounded ${isActive ? "bg-blue-500" : "hover:bg-gray-700"}`}>Employees</NavLink></li>
          <li><NavLink to="projects" className={({isActive}) => `block px-3 py-2 rounded ${isActive ? "bg-blue-500" : "hover:bg-gray-700"}`}>Projects</NavLink></li>
          <li><NavLink to="tasks" className={({isActive}) => `block px-3 py-2 rounded ${isActive ? "bg-blue-500" : "hover:bg-gray-700"}`}>Tasks</NavLink></li>
        </ul>

        {/* 🔥 Logout Button */}
        <button
          onClick={() => setShowLogout(true)}
          className="bg-red-500 mt-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </div>

      {/* 🔥 Modal */}
      {showLogout && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-lg w-80">
            <h2 className="text-lg font-semibold mb-4">
              Are you sure you want to logout?
            </h2>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowLogout(false)}
                className="bg-gray-400 text-white px-4 py-1 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-1 rounded"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminLayout;