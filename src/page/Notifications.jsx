import React, { useEffect, useState } from "react";
import axios from "axios";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchNotifications = async () => {
    const res = await axios.get("http://localhost:3000/notifications");

    // ✅ Only this user's notifications
    const userNotifications = res.data.filter(
      (n) => n.userId == user.id
    );

    setNotifications(userNotifications);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // ✅ Delete
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/notifications/${id}`);
    fetchNotifications();
  };

  // ✅ Mark as read
  const handleRead = async (n) => {
    await axios.put(`http://localhost:3000/notifications/${n.id}`, {
      ...n,
      read: true,
    });
    fetchNotifications();
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Notifications
      </h1>

      {notifications.length === 0 && (
        <p className="text-gray-500">No notifications</p>
      )}

      {notifications.map((n) => (
        <div
          key={n.id}
          className={`p-4 mb-3 rounded shadow flex justify-between items-center
          ${n.read ? "bg-gray-200" : "bg-white border-l-4 border-blue-500"}`}
        >
          <div>
            <p className="font-medium">{n.message}</p>

            {/* Optional time */}
            <p className="text-xs text-gray-500">
              {n.time || "Just now"}
            </p>
          </div>

          <div className="flex gap-2">
            
            {!n.read && (
              <button
                onClick={() => handleRead(n)}
                className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
              >
                Mark Read
              </button>
            )}

            <button
              onClick={() => handleDelete(n.id)}
              className="bg-red-500 text-white px-3 py-1 rounded text-sm"
            >
              Delete
            </button>

          </div>
        </div>
      ))}

    </div>
  );
};

export default Notifications;