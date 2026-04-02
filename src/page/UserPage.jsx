

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const UserPage = () => {
//   const [tasks, setTasks] = useState([]);
//   const [projects, setProjects] = useState([]);

//   const user = JSON.parse(localStorage.getItem("user"));

//   // 🔥 Fetch Data
//   const fetchData = async () => {
//     const t = await axios.get("http://localhost:3000/tasks");
//     const p = await axios.get("http://localhost:3000/projects");

//     const myTasks = t.data.filter(
//       (task) => task.assignedTo == user.id
//     );

//     setTasks(myTasks);
//     setProjects(p.data);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // 🔥 Status Update
//   const handleStatusChange = async (id, newStatus) => {
//     const task = tasks.find((t) => t.id === id);

//     await axios.put(`http://localhost:3000/tasks/${id}`, {
//       ...task,
//       status: newStatus,
//     });

//     fetchData();
//   };

//   return (
//     <div className="p-4 md:p-6">

//       <h1 className="text-2xl font-bold mb-4">
//         My Tasks
//       </h1>

//       {tasks.length === 0 && (
//         <p className="text-gray-500">No tasks assigned</p>
//       )}

//       {/* 🔥 RESPONSIVE LIST */}
//       <div className="space-y-3">
//         {tasks.map((task) => (
//           <div
//             key={task.id}
//             className="bg-white shadow-md p-4 rounded flex flex-col sm:flex-row justify-between gap-3"
//           >
//             {/* LEFT */}
//             <div>
//               <h2 className="font-semibold text-lg">
//                 {task.title}
//               </h2>

//               <p className="text-sm text-gray-500">
//                 Project:{" "}
//                 {projects.find((p) => p.id == task.projectId)?.name}
//               </p>

//               {/* Optional due date */}
//               {task.dueDate && (
//                 <p className="text-xs text-gray-400">
//                   Due: {task.dueDate}
//                 </p>
//               )}
//             </div>

//             {/* RIGHT */}
//             <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
//               <span className="text-sm">Status:</span>

//               <select
//                 value={task.status}
//                 onChange={(e) =>
//                   handleStatusChange(task.id, e.target.value)
//                 }
//                 className="border p-1 rounded w-full sm:w-auto"
//               >
//                 <option>To Do</option>
//                 <option>In Progress</option>
//                 <option>Done</option>
//               </select>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default UserPage;


import React, { useEffect, useState } from "react";
import axios from "axios";

const UserPage = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);

  // 🔥 SEE MORE
  const [showAll, setShowAll] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const visibleTasks = showAll
    ? tasks
    : tasks.slice(0, 4);

  // 🔥 Fetch Data
  const fetchData = async () => {
    const t = await axios.get("http://localhost:3000/tasks");
    const p = await axios.get("http://localhost:3000/projects");

    const myTasks = t.data.filter(
      (task) => task.assignedTo == user.id
    );

    setTasks(myTasks);
    setProjects(p.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔥 Status Update
  const handleStatusChange = async (id, newStatus) => {
    const task = tasks.find((t) => t.id === id);

    await axios.put(`http://localhost:3000/tasks/${id}`, {
      ...task,
      status: newStatus,
    });

    fetchData();
  };

  return (
    <div className="p-4 md:p-6">

      <h1 className="text-2xl font-bold mb-4">
        My Tasks
      </h1>

      {tasks.length === 0 && (
        <p className="text-gray-500">No tasks assigned</p>
      )}

      {/* 🔥 LIST */}
      <div className="space-y-3">
        {visibleTasks.map((task) => (
          <div
            key={task.id}
            className="bg-white shadow-md p-4 rounded flex flex-col sm:flex-row justify-between gap-3"
          >
            <div>
              <h2 className="font-semibold text-lg">
                {task.title}
              </h2>

              <p className="text-sm text-gray-500">
                Project:{" "}
                {projects.find((p) => p.id == task.projectId)?.name}
              </p>

              {task.dueDate && (
                <p className="text-xs text-gray-400">
                  Due: {task.dueDate}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <span className="text-sm">Status:</span>

              <select
                value={task.status}
                onChange={(e) =>
                  handleStatusChange(task.id, e.target.value)
                }
                className="border p-1 rounded w-full sm:w-auto"
              >
                <option>To Do</option>
                <option>In Progress</option>
                <option>Done</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* 🔥 SEE MORE */}
      {tasks.length > 4 && (
        <div className="text-center mt-4">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-blue-600 font-semibold hover:underline"
          >
            {showAll ? "Show Less" : "See More"}
          </button>
        </div>
      )}

    </div>
  );
};

export default UserPage;