


// import { NavLink, Outlet, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import axios from "axios";

// const UserLayout = () => {
//   const navigate = useNavigate();

//   const [showLogout, setShowLogout] = useState(false);
//   const [notifications, setNotifications] = useState([]);
//   const [open, setOpen] = useState(false);

//   const user = JSON.parse(localStorage.getItem("user"));

//   // 🔔 Fetch notifications
//   useEffect(() => {
//     fetchNotifications();
//   }, []);

//   const fetchNotifications = async () => {
//     const res = await axios.get("http://localhost:3000/notifications");

//     const userNotifications = res.data.filter(
//       (n) => n.userId == user.id
//     );

//     setNotifications(userNotifications);
//   };

//   const unreadCount = notifications.filter((n) => !n.read).length;

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     navigate("/");
//   };

//   return (
//     <div className="bg-gray-100">

//       {/* 🔵 SIDEBAR (FIXED) */}
//       <div
//         className={`fixed top-0 left-0 h-screen w-60 bg-gray-900 text-white p-4 
//         transform ${open ? "translate-x-0" : "-translate-x-full"} 
//         md:translate-x-0 transition-transform duration-300 z-50 flex flex-col`}
//       >
//         {/* ❌ Mobile Close */}
//         <button
//           className="md:hidden mb-3"
//           onClick={() => setOpen(false)}
//         >
//           ✖
//         </button>

//         <h2 className="text-xl font-bold mb-6">User Panel</h2>

//         <ul className="space-y-2 flex-1">
//           <li>
//             <NavLink
//               to="projects"
//               className={({ isActive }) =>
//                 `block px-3 py-2 rounded ${
//                   isActive ? "bg-blue-500" : "hover:bg-gray-700"
//                 }`
//               }
//             >
//               My Projects
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="tasks"
//               className={({ isActive }) =>
//                 `block px-3 py-2 rounded ${
//                   isActive ? "bg-blue-500" : "hover:bg-gray-700"
//                 }`
//               }
//             >
//               Tasks
//             </NavLink>
//           </li>

//           <li>
//             <NavLink
//               to="notifications"
//               className={({ isActive }) =>
//                 `block px-3 py-2 rounded ${
//                   isActive ? "bg-blue-500" : "hover:bg-gray-700"
//                 }`
//               }
//             >
//               Notifications
//             </NavLink>
//           </li>
//         </ul>

//         <button
//           onClick={() => setShowLogout(true)}
//           className="bg-red-500 mt-4 py-2 rounded w-full"
//         >
//           Logout
//         </button>
//       </div>

//       {/* 🔝 TOPBAR (FIXED) */}
//       <div className="fixed top-0 left-0 md:left-60 right-0 bg-white p-3 shadow z-40 flex justify-between items-center">

//         {/* ☰ MOBILE MENU */}
//         <button
//           className="md:hidden"
//           onClick={() => setOpen(true)}
//         >
//           ☰
//         </button>

//         {/* RIGHT SIDE */}
//         <div className="flex items-center gap-4 ml-auto">

//           {/* 🔔 Bell */}
//           <div className="relative">
//             <button
//               onClick={() => navigate("/user/notifications")}
//               className="text-xl hover:scale-110 transition"
//             >
//               🔔
//             </button>

//             {unreadCount > 0 && (
//               <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
//                 {unreadCount}
//               </span>
//             )}
//           </div>

//           {/* 👤 USER */}
//           <p className="font-semibold hidden sm:block">
//             {user?.name}
//           </p>
//         </div>
//       </div>

//       {/* 🔽 CONTENT */}
//       <div className="mt-14 md:ml-60 p-4 md:p-6">
//         <Outlet />
//       </div>

//       {/* 🔥 LOGOUT MODAL */}
//       {showLogout && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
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

// export default UserLayout;


import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const UserLayout = () => {
  const navigate = useNavigate();

  const [showLogout, setShowLogout] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const [permissions, setPermissions] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ MENU CONFIG (Dynamic)
  const menuItems = [
    { name: "Projects", path: "projects", key: "projects" },
    { name: "Tasks", path: "tasks", key: "tasks" },
    { name: "Employees", path: "employees", key: "employees" },
    { name: "Roles", path: "roles", key: "roles" },
    { name: "Notifications", path: "notifications", key: "notifications" },
  ];

  // 🔔 Initial Load
  useEffect(() => {
    fetchNotifications();
    fetchUserPermissions();
  }, []);

  // 🔔 Fetch Notifications
  const fetchNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:3000/notifications");

      const userNotifications = res.data.filter(
        (n) => n.userId == user.id
      );

      setNotifications(userNotifications);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Fetch Permissions
  const fetchUserPermissions = async () => {
    try {
      const res = await axios.get("http://localhost:3000/roles");

      const role = res.data.find(
        (r) => r.id === user.roleId
      );

      setPermissions(role?.permissions);
    } catch (err) {
      console.log(err);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="bg-gray-100">

      {/* 🔵 SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-screen w-60 bg-gray-900 text-white p-4 
        transform ${open ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 transition-transform duration-300 z-50 flex flex-col`}
      >
        {/* ❌ Close Mobile */}
        <button
          className="md:hidden mb-3"
          onClick={() => setOpen(false)}
        >
          ✖
        </button>

        <h2 className="text-xl font-bold mb-6">User Panel</h2>

        {/* ✅ Dynamic Sidebar */}
        <ul className="space-y-2 flex-1">
          {menuItems.map((item) =>
            permissions?.[item.key]?.view ? (
              <li key={item.key}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded ${
                      isActive ? "bg-blue-500" : "hover:bg-gray-700"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ) : null
          )}
        </ul>

        {/* 🔴 Logout */}
        <button
          onClick={() => setShowLogout(true)}
          className="bg-red-500 mt-4 py-2 rounded w-full"
        >
          Logout
        </button>
      </div>

      {/* 🔝 TOPBAR */}
      <div className="fixed top-0 left-0 md:left-60 right-0 bg-white p-3 shadow z-40 flex justify-between items-center">

        {/* ☰ Mobile Menu */}
        <button
          className="md:hidden"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4 ml-auto">

          {/* 🔔 Notification */}
          <div className="relative">
            <button
              onClick={() => navigate("/user/notifications")}
              className="text-xl hover:scale-110 transition"
            >
              🔔
            </button>

            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>

          {/* 👤 USER */}
          <p className="font-semibold hidden sm:block">
            {user?.name}
          </p>
        </div>
      </div>

      {/* 🔽 CONTENT */}
      <div className="mt-14 md:ml-60 p-4 md:p-6">
        <Outlet />
      </div>

      {/* 🔥 LOGOUT MODAL */}
      {showLogout && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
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

export default UserLayout;