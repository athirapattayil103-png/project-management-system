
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
import UserProjects from "./page/UserProjects";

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
      <Route path="projects" element={<UserProjects />} />
      <Route path="roles"element={<Roles/>}/>
            <Route path="employees"element={<Employees/>}/>

  <Route path="tasks" element={<UserPage />} />
  <Route path="notifications" element={<Notifications />} />
</Route>

    </Routes>
  );
};

export default App;