



// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Notifications = () => {
//   const [notifications, setNotifications] = useState([]);
//   const [viewNotif, setViewNotif] = useState(null); // 🔥 view modal

//   const user = JSON.parse(localStorage.getItem("user"));

//   // 🔔 Fetch Notifications
//   const fetchNotifications = async () => {
//     const res = await axios.get("http://localhost:3000/notifications");

//     const userNotifications = res.data.filter(
//       (n) => n.userId == user.id
//     );

//     setNotifications(userNotifications);
//   };

//   useEffect(() => {
//     fetchNotifications();
//   }, []);

//   // ❌ Delete
//   const handleDelete = async (id) => {
//     await axios.delete(`http://localhost:3000/notifications/${id}`);
//     fetchNotifications();
//   };

//   // ✅ Mark as read
//   const handleRead = async (n) => {
//     await axios.put(`http://localhost:3000/notifications/${n.id}`, {
//       ...n,
//       read: true,
//     });
//     fetchNotifications();
//   };

//   return (
//     <div className="p-4 md:p-6">

//       <h1 className="text-2xl font-bold mb-4">
//         Notifications
//       </h1>

//       {notifications.length === 0 && (
//         <p className="text-gray-500">No notifications</p>
//       )}

//       {/* 🔥 LIST */}
//       <div className="space-y-3">
//         {notifications.map((n) => (
//           <div
//             key={n.id}
//             className={`p-4 rounded shadow flex flex-col sm:flex-row justify-between gap-3
//             ${n.read ? "bg-gray-200" : "bg-white border-l-4 border-blue-500"}`}
//           >
//             {/* LEFT */}
//             <div>
//               <p className="font-medium">{n.message}</p>

//               <p className="text-xs text-gray-500">
//                 {n.time || "Just now"}
//               </p>
//             </div>

//             {/* RIGHT BUTTONS */}
//             <div className="flex flex-wrap gap-2">

//               {/* 👁 VIEW */}
//               <button
//                 onClick={() => setViewNotif(n)}
//                 className="bg-green-500 text-white px-3 py-1 rounded text-sm"
//               >
//                 View
//               </button>

//               {/* ✅ MARK READ */}
//               {!n.read && (
//                 <button
//                   onClick={() => handleRead(n)}
//                   className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
//                 >
//                   Mark Read
//                 </button>
//               )}

//               {/* ❌ DELETE */}
//               <button
//                 onClick={() => handleDelete(n.id)}
//                 className="bg-red-500 text-white px-3 py-1 rounded text-sm"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* 🔥 VIEW MODAL */}
//       {viewNotif && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
//           <div className="bg-white p-6 rounded w-[90%] max-w-md shadow-lg">

//             <h2 className="text-xl font-bold mb-3">
//               Notification Details
//             </h2>

//             <p className="mb-2">
//               <strong>Message:</strong> {viewNotif.message}
//             </p>

//             <p className="text-sm text-gray-500">
//               {viewNotif.time || "Just now"}
//             </p>

//             <button
//               onClick={() => setViewNotif(null)}
//               className="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full"
//             >
//               Close
//             </button>

//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Notifications;


import React, { useEffect, useState } from "react";
import axios from "axios";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [viewNotif, setViewNotif] = useState(null);

  // 🔥 SEE MORE
  const [showAll, setShowAll] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const visibleNotifications = showAll
    ? notifications
    : notifications.slice(0, 4);

  // 🔔 Fetch Notifications
  const fetchNotifications = async () => {
    const res = await axios.get("http://localhost:3000/notifications");

    const userNotifications = res.data.filter(
      (n) => n.userId == user.id
    );

    setNotifications(userNotifications);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // ❌ Delete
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
    <div className="p-4 md:p-6">

      <h1 className="text-2xl font-bold mb-4">
        Notifications
      </h1>

      {notifications.length === 0 && (
        <p className="text-gray-500">No notifications</p>
      )}

      {/* 🔥 LIST */}
      <div className="space-y-3">
        {visibleNotifications.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded shadow flex flex-col sm:flex-row justify-between gap-3
            ${n.read ? "bg-gray-200" : "bg-white border-l-4 border-blue-500"}`}
          >
            <div>
              <p className="font-medium">{n.message}</p>

              <p className="text-xs text-gray-500">
                {n.time || "Just now"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">

              {/* 👁 VIEW */}
              <button
                onClick={() => setViewNotif(n)}
                className="bg-green-500 text-white px-3 py-1 rounded text-sm"
              >
                View
              </button>

              {/* ✅ MARK READ */}
              {!n.read && (
                <button
                  onClick={() => handleRead(n)}
                  className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                >
                  Mark Read
                </button>
              )}

              {/* ❌ DELETE */}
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

      {/* 🔥 SEE MORE */}
      {notifications.length > 4 && (
        <div className="text-center mt-4">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-blue-600 font-semibold hover:underline"
          >
            {showAll ? "Show Less" : "See More"}
          </button>
        </div>
      )}

      {/* 🔥 VIEW MODAL */}
      {viewNotif && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
          <div className="bg-white p-6 rounded w-[90%] max-w-md shadow-lg">

            <h2 className="text-xl font-bold mb-3">
              Notification Details
            </h2>

            <p className="mb-2">
              <strong>Message:</strong> {viewNotif.message}
            </p>

            <p className="text-sm text-gray-500">
              {viewNotif.time || "Just now"}
            </p>

            <button
              onClick={() => setViewNotif(null)}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;