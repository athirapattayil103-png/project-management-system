import React, { useEffect, useState } from "react";
import axios from "axios";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    const res = await axios.get("http://localhost:3000/notifications");
    setNotifications(res.data);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Notifications</h1>

      {notifications.map((n) => (
        <div key={n.id} className="border p-3 mb-2">
          <p>{n.message}</p>
          <p>User ID: {n.userId}</p>
        </div>
      ))}
    </div>
  );
};

export default Notifications;