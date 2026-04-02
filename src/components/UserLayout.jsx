


// import { NavLink, Outlet, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import axios from "axios";

// const UserLayout = () => {
//   const navigate = useNavigate();

//   const [showLogout, setShowLogout] = useState(false);
//   const [notifications, setNotifications] = useState([]);
//   const [open, setOpen] = useState(false); // mobile sidebar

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
//     <div className="flex min-h-screen bg-gray-100">

//       {/* 🔵 SIDEBAR */}
//      <div className={`fixed md:static top-0 left-0 h-screen md:h-auto w-60 bg-gray-900 text-white p-4 
// transform ${open ? "translate-x-0" : "-translate-x-full"} 
// md:translate-x-0 transition-transform duration-300 z-50`}>
//         {/* ❌ Close button (mobile) */}
//         <button
//           className="md:hidden mb-3"
//           onClick={() => setOpen(false)}
//         >
//           ✖
//         </button>

//         <h2 className="text-xl font-bold mb-6">User Panel</h2>

//         <ul className="space-y-2 flex-1">
//           <li>
//             <NavLink to="projects" className={({ isActive }) =>
//               `block px-3 py-2 rounded ${
//                 isActive ? "bg-blue-500" : "hover:bg-gray-700"
//               }`
//             }>
//               My Projects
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

//           <li>
//             <NavLink to="notifications" className={({ isActive }) =>
//               `block px-3 py-2 rounded ${
//                 isActive ? "bg-blue-500" : "hover:bg-gray-700"
//               }`
//             }>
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

//       {/* 🔷 MAIN */}
//       <div className="flex-1 flex flex-col">

//         {/* 🔝 TOPBAR (FIXED ALIGNMENT 🔥) */}
//         <div className="flex justify-between items-center bg-white p-3 shadow">

//           {/* ☰ MOBILE MENU */}
//           <button
//             className="md:hidden"
//             onClick={() => setOpen(true)}
//           >
//             ☰
//           </button>

//           {/* RIGHT SIDE */}
//           <div className="flex items-center gap-4 ml-auto">

//             {/* 🔔 Bell */}
//             <div className="relative">
//               <button
//                 onClick={() => navigate("/user/notifications")}
//                 className="text-xl hover:scale-110 transition"
//               >
//                 🔔
//               </button>

//               {unreadCount > 0 && (
//                 <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
//                   {unreadCount}
//                 </span>
//               )}
//             </div>

//             {/* 👤 USER NAME */}
//             <p className="font-semibold hidden sm:block">
//               {user?.name}
//             </p>
//           </div>
//         </div>

//         {/* 🔽 PAGE CONTENT */}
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

// export default UserLayout;


import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const UserLayout = () => {
  const navigate = useNavigate();

  const [showLogout, setShowLogout] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔔 Fetch notifications
  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    const res = await axios.get("http://localhost:3000/notifications");

    const userNotifications = res.data.filter(
      (n) => n.userId == user.id
    );

    setNotifications(userNotifications);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="bg-gray-100">

      {/* 🔵 SIDEBAR (FIXED) */}
      <div
        className={`fixed top-0 left-0 h-screen w-60 bg-gray-900 text-white p-4 
        transform ${open ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 transition-transform duration-300 z-50 flex flex-col`}
      >
        {/* ❌ Mobile Close */}
        <button
          className="md:hidden mb-3"
          onClick={() => setOpen(false)}
        >
          ✖
        </button>

        <h2 className="text-xl font-bold mb-6">User Panel</h2>

        <ul className="space-y-2 flex-1">
          <li>
            <NavLink
              to="projects"
              className={({ isActive }) =>
                `block px-3 py-2 rounded ${
                  isActive ? "bg-blue-500" : "hover:bg-gray-700"
                }`
              }
            >
              My Projects
            </NavLink>
          </li>

          <li>
            <NavLink
              to="tasks"
              className={({ isActive }) =>
                `block px-3 py-2 rounded ${
                  isActive ? "bg-blue-500" : "hover:bg-gray-700"
                }`
              }
            >
              Tasks
            </NavLink>
          </li>

          <li>
            <NavLink
              to="notifications"
              className={({ isActive }) =>
                `block px-3 py-2 rounded ${
                  isActive ? "bg-blue-500" : "hover:bg-gray-700"
                }`
              }
            >
              Notifications
            </NavLink>
          </li>
        </ul>

        <button
          onClick={() => setShowLogout(true)}
          className="bg-red-500 mt-4 py-2 rounded w-full"
        >
          Logout
        </button>
      </div>

      {/* 🔝 TOPBAR (FIXED) */}
      <div className="fixed top-0 left-0 md:left-60 right-0 bg-white p-3 shadow z-40 flex justify-between items-center">

        {/* ☰ MOBILE MENU */}
        <button
          className="md:hidden"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4 ml-auto">

          {/* 🔔 Bell */}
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