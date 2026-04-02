
// import { NavLink, Outlet, useNavigate } from "react-router-dom";
// import { useState } from "react";

// const AdminLayout = () => {
//   const navigate = useNavigate();

//   const [open, setOpen] = useState(false); // 🔥 sidebar toggle
//   const [showLogout, setShowLogout] = useState(false);

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     navigate("/");
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100">

//       {/* 🔵 SIDEBAR */}
//       <div
//         className={`fixed md:static top-0 left-0 h-screen w-60 bg-gray-900 text-white p-4 transform 
//         ${open ? "translate-x-0" : "-translate-x-full"} 
//         md:translate-x-0 transition-transform duration-300 z-50 flex flex-col`}
//       >
//         {/* ❌ Close button (mobile) */}
//         <button
//           className="md:hidden mb-3"
//           onClick={() => setOpen(false)}
//         >
//           ✖
//         </button>

//         <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

//         <ul className="space-y-2 flex-1">
//           <li>
//             <NavLink to="roles" className={({ isActive }) =>
//               `block px-3 py-2 rounded ${
//                 isActive ? "bg-blue-500" : "hover:bg-gray-700"
//               }`
//             }>
//               Roles
//             </NavLink>
//           </li>

//           <li>
//             <NavLink to="employees" className={({ isActive }) =>
//               `block px-3 py-2 rounded ${
//                 isActive ? "bg-blue-500" : "hover:bg-gray-700"
//               }`
//             }>
//               Employees
//             </NavLink>
//           </li>

//           <li>
//             <NavLink to="projects" className={({ isActive }) =>
//               `block px-3 py-2 rounded ${
//                 isActive ? "bg-blue-500" : "hover:bg-gray-700"
//               }`
//             }>
//               Projects
//             </NavLink>
//           </li>

//           <li>
//             <NavLink to="tasks" className={({ isActive }) =>
//               `block px-3 py-2 rounded ${
//                 isActive ? "bg-blue-500" : "hover:bg-gray-700"
//               }`
//             }>
//               Tasks
//             </NavLink>
//           </li>
//         </ul>

//         {/* 🔥 Logout */}
//         <button
//           onClick={() => setShowLogout(true)}
//           className="bg-red-500 py-2 rounded w-full"
//         >
//           Logout
//         </button>
//       </div>

//       {/* 🔷 MAIN */}
//       <div className="flex-1 flex flex-col">

//         {/* 🔝 TOPBAR */}
//         <div className="flex justify-between items-center bg-white p-3 shadow">

//           {/* ☰ MENU */}
//           <button
//             className="md:hidden text-xl"
//             onClick={() => setOpen(true)}
//           >
//             ☰
//           </button>

//           <h1 className="font-semibold">Admin Dashboard</h1>

//           <div></div> {/* spacing */}
//         </div>

//         {/* CONTENT */}
//         <div className="p-4 md:p-6">
//           <Outlet />
//         </div>
//       </div>

//       {/* 🔥 LOGOUT MODAL */}
//       {showLogout && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
//           <div className="bg-white p-6 rounded w-[90%] max-w-sm">

//             <h2 className="mb-4 font-semibold">
//               Are you sure you want to logout?
//             </h2>

//             <div className="flex gap-2">
//               <button
//                 onClick={() => setShowLogout(false)}
//                 className="bg-gray-400 text-white px-3 py-1 rounded w-full"
//               >
//                 Cancel
//               </button>

//               <button
//                 onClick={handleLogout}
//                 className="bg-red-500 text-white px-3 py-1 rounded w-full"
//               >
//                 Logout
//               </button>
//             </div>

//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminLayout;


import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

const AdminLayout = () => {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">

      {/* 🔵 SIDEBAR (STICKY 🔥) */}
      <div
        className={`fixed md:static top-0 left-0 h-full w-60 bg-gray-900 text-white p-4 transform 
        ${open ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 transition-transform duration-300 z-50 flex flex-col`}
      >
        <button className="md:hidden mb-3" onClick={() => setOpen(false)}>
          ✖
        </button>

        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        <ul className="space-y-2 flex-1">
          <li>
            <NavLink to="roles" className={({ isActive }) =>
              `block px-3 py-2 rounded ${
                isActive ? "bg-blue-500" : "hover:bg-gray-700"
              }`
            }>
              Roles
            </NavLink>
          </li>

          <li>
            <NavLink to="employees" className={({ isActive }) =>
              `block px-3 py-2 rounded ${
                isActive ? "bg-blue-500" : "hover:bg-gray-700"
              }`
            }>
              Employees
            </NavLink>
          </li>

          <li>
            <NavLink to="projects" className={({ isActive }) =>
              `block px-3 py-2 rounded ${
                isActive ? "bg-blue-500" : "hover:bg-gray-700"
              }`
            }>
              Projects
            </NavLink>
          </li>

          <li>
            <NavLink to="tasks" className={({ isActive }) =>
              `block px-3 py-2 rounded ${
                isActive ? "bg-blue-500" : "hover:bg-gray-700"
              }`
            }>
              Tasks
            </NavLink>
          </li>
        </ul>

        <button
          onClick={() => setShowLogout(true)}
          className="bg-red-500 py-2 rounded w-full"
        >
          Logout
        </button>
      </div>

      {/* 🔷 MAIN */}
      <div className="flex-1 flex flex-col h-full">

        {/* 🔝 TOPBAR (FIXED HEIGHT) */}
        <div className="flex justify-between items-center bg-white p-3 shadow flex-shrink-0">
          <button
            className="md:hidden text-xl"
            onClick={() => setOpen(true)}
          >
            ☰
          </button>

          <h1 className="font-semibold">Admin Dashboard</h1>
          <div></div>
        </div>

        {/* 🔽 CONTENT (SCROLL ONLY HERE 🔥) */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </div>
      </div>

      {/* 🔥 LOGOUT MODAL */}
      {showLogout && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-[90%] max-w-sm">

            <h2 className="mb-4 font-semibold">
              Are you sure you want to logout?
            </h2>

            <div className="flex gap-2">
              <button
                onClick={() => setShowLogout(false)}
                className="bg-gray-400 text-white px-3 py-1 rounded w-full"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-3 py-1 rounded w-full"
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