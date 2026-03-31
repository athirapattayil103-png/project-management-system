import { Link, Outlet } from "react-router-dom";

const UserLayout = () => {
  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <div className="w-60 bg-gray-600 text-white p-4">
        <h2 className="text-xl font-bold mb-6">User</h2>

        <ul className="space-y-3">
          <li><Link to="tasks">Tasks</Link></li>
          <li><Link to="notifications">Notifications</Link></li>
        </ul>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </div>

    </div>
  );
};

export default UserLayout;