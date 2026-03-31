// import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "./page/Login";
// import Roles from "./page/Roles";
// import Employees from "./page/Employees";
// import Projects from "./page/Projects";
// import Tasks from "./page/Tasks";
// import Notifications from "./page/Notifications";

// const App = () => {
//   const user = JSON.parse(localStorage.getItem("user"));

//   return (
//     <Routes>
//       {/* Login page */}
//       <Route path="/" element={<Login />} />

//       {/* Protected routes */}
//       {user && (
//         <>
//           <Route path="/roles" element={<Roles />} />
//           <Route path="/employees" element={<Employees />} />
//           <Route path="/projects" element={<Projects />} />
//           <Route path="/tasks" element={<Tasks />} />
//           <Route path="/notifications" element={<Notifications />} />
//         </>
//       )}

//       {/* Redirect */}
//       <Route path="*" element={<Navigate to="/" />} />
//     </Routes>
//   );
// };

// export default App;


// import { Routes, Route } from "react-router-dom";
// import Login from "./page/Login";
// import AdminPage from "./page/AdminPage";
// import UserPage from "./page/UserPage";
// import { useState } from "react"; // ✅ ADD

// const App = () => {
//   const [user, setUser] = useState(null); // ✅ ADD

//   return (
//     <Routes>
//       {/* ✅ PASS setUser */}
//       <Route path="/" element={<Login setUser={setUser} />} />
//       <Route path="/admin" element={<AdminPage />} />
//       <Route path="/user" element={<UserPage />} />
//     </Routes>
//   );
// };

// export default App;


import { Routes, Route } from "react-router-dom";
import Login from "./page/Login";

import AdminLayout from "./components/AdminLayout";
import UserLayout from "./components/UserLayout";

import Roles from "./page/Roles";
import Employees from "./page/Employees";
import Projects from "./page/Projects";
import Tasks from "./page/Tasks";
import Notifications from "./page/Notifications";
import UserPage from "./page/UserPage";

import { useState } from "react";

const App = () => {
  const [user, setUser] = useState(null);

  return (
    <Routes>

      {/* Login */}
      <Route path="/" element={<Login setUser={setUser} />} />

      {/* Admin Dashboard */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="roles" element={<Roles />} />
        <Route path="employees" element={<Employees />} />
        <Route path="projects" element={<Projects />} />
        <Route path="tasks" element={<Tasks />} />
      </Route>

      {/* User Dashboard */}
      <Route path="/user" element={<UserLayout />}>
  <Route path="tasks" element={<UserPage />} />
  <Route path="notifications" element={<Notifications />} />
</Route>

    </Routes>
  );
};

export default App;