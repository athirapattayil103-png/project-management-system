


// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Tasks = () => {
//   const [tasks, setTasks] = useState([]);
//   const [projects, setProjects] = useState([]);
//   const [employees, setEmployees] = useState([]);

//   const [showModal, setShowModal] = useState(false);
//   const [viewTask, setViewTask] = useState(null);
//   const [editTask, setEditTask] = useState(null);

//   const [form, setForm] = useState({
//     title: "",
//     projectId: "",
//     assignedTo: "",
//     status: "To Do",
//     dueDate: "",
//   });

//   // 🔥 SEE MORE STATE
//   const [showAll, setShowAll] = useState(false);

//   const visibleTasks = showAll
//     ? tasks
//     : tasks.slice(0, 4);

//   // 🔥 Fetch Data
//   const fetchData = async () => {
//     const t = await axios.get("http://localhost:3000/tasks");
//     const p = await axios.get("http://localhost:3000/projects");
//     const e = await axios.get("http://localhost:3000/employees");

//     setTasks(t.data);
//     setProjects(p.data);
//     setEmployees(e.data);
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // 🔥 Handle input
//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const selectedProject = projects.find(
//     (p) => p.id == form.projectId
//   );

//   const teamMembers = employees.filter((emp) =>
//     selectedProject?.team?.includes(emp.id)
//   );

//   // 🔥 Add
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await axios.post("http://localhost:3000/tasks", form);

//     await axios.post("http://localhost:3000/notifications", {
//       message: "New Task Assigned",
//       userId: form.assignedTo,
//     });

//     setForm({
//       title: "",
//       projectId: "",
//       assignedTo: "",
//       status: "To Do",
//       dueDate: "",
//     });

//     setShowModal(false);
//     fetchData();
//   };

//   // 🔥 Update
//   const handleUpdate = async (e) => {
//     e.preventDefault();

//     await axios.put(
//       `http://localhost:3000/tasks/${editTask.id}`,
//       form
//     );

//     setEditTask(null);
//     setShowModal(false);
//     fetchData();
//   };

//   // 🔥 Delete
//   const handleDelete = async (id) => {
//     await axios.delete(`http://localhost:3000/tasks/${id}`);
//     fetchData();
//   };

//   return (
//     <div className="p-4 md:p-6">

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
//         <h1 className="text-2xl font-bold">Tasks</h1>

//         <button
//           onClick={() => {
//             setForm({
//               title: "",
//               projectId: "",
//               assignedTo: "",
//               status: "To Do",
//               dueDate: "",
//             });
//             setEditTask(null);
//             setShowModal(true);
//           }}
//           className="bg-blue-600 text-white px-4 py-2 rounded w-full sm:w-auto"
//         >
//           + Add Task
//         </button>
//       </div>

//       {/* LIST */}
//       <div className="space-y-3">
//         {visibleTasks.map((task) => (
//           <div
//             key={task.id}
//             className="bg-white shadow p-4 rounded flex flex-col sm:flex-row justify-between gap-3"
//           >
//             <div>
//               <h2 className="font-semibold text-lg">{task.title}</h2>

//               <p className="text-sm text-gray-500">
//                 Project:{" "}
//                 {projects.find((p) => p.id == task.projectId)?.name}
//               </p>

//               <p className="text-sm text-gray-500">
//                 Assigned:{" "}
//                 {employees.find((e) => e.id == task.assignedTo)?.name}
//               </p>

//               <p className="text-sm">
//                 Status:{" "}
//                 <span className="font-semibold">{task.status}</span>
//               </p>

//               {task.dueDate && (
//                 <p className="text-xs text-gray-400">
//                   Due: {task.dueDate}
//                 </p>
//               )}
//             </div>

//             <div className="flex flex-wrap gap-2">
//               <button
//                 onClick={() => setViewTask(task)}
//                 className=" text-green-600 px-3 py-1 rounded"
//               >
//                 View
//               </button>

//               <button
//                 onClick={() => {
//                   setEditTask(task);
//                   setForm(task);
//                   setShowModal(true);
//                 }}
//                 className=" text-yellow-600 px-3 py-1 rounded"
//               >
//                 Edit
//               </button>

//               <button
//                 onClick={() => handleDelete(task.id)}
//                 className=" text-red-600 px-3 py-1 rounded"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* 🔥 SEE MORE */}
//       {tasks.length > 4 && (
//         <div className="text-center mt-4">
//           <button
//             onClick={() => setShowAll(!showAll)}
//             className="text-blue-600 font-semibold hover:underline"
//           >
//             {showAll ? "Show Less" : "See More"}
//           </button>
//         </div>
//       )}

//       {/* MODAL */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
//           <div className="bg-white p-6 rounded w-[90%] max-w-md shadow-lg">

//             <h2 className="text-xl font-bold mb-4">
//               {editTask ? "Edit Task" : "Add Task"}
//             </h2>

//             <form
//               onSubmit={editTask ? handleUpdate : handleSubmit}
//               className="flex flex-col gap-3"
//             >
//               <input
//                 type="text"
//                 name="title"
//                 placeholder="Task Title"
//                 value={form.title}
//                 onChange={handleChange}
//                 className="border p-2 rounded w-full"
//               />

//               <select
//                 name="projectId"
//                 value={form.projectId}
//                 onChange={handleChange}
//                 className="border p-2 rounded w-full"
//               >
//                 <option value="">Select Project</option>
//                 {projects.map((p) => (
//                   <option key={p.id} value={p.id}>
//                     {p.name}
//                   </option>
//                 ))}
//               </select>

//               <select
//                 name="assignedTo"
//                 value={form.assignedTo}
//                 onChange={handleChange}
//                 className="border p-2 rounded w-full"
//               >
//                 <option value="">Assign To</option>
//                 {teamMembers.map((emp) => (
//                   <option key={emp.id} value={emp.id}>
//                     {emp.name}
//                   </option>
//                 ))}
//               </select>

//               <input
//                 type="date"
//                 name="dueDate"
//                 value={form.dueDate || ""}
//                 onChange={handleChange}
//                 className="border p-2 rounded w-full"
//               />

//               <div className="flex gap-2 mt-3">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setShowModal(false);
//                     setEditTask(null);
//                   }}
//                   className="bg-gray-400 text-white px-3 py-1 rounded w-full"
//                 >
//                   Cancel
//                 </button>

//                 <button className="bg-blue-600 text-white px-3 py-1 rounded w-full">
//                   {editTask ? "Update" : "Save"}
//                 </button>
//               </div>
//             </form>

//           </div>
//         </div>
//       )}

//       {/* VIEW */}
//       {viewTask && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
//           <div className="bg-white p-6 rounded w-[90%] max-w-md shadow-lg">

//             <h2 className="text-xl font-bold mb-4">Task Details</h2>

//             <p><strong>Title:</strong> {viewTask.title}</p>
//             <p><strong>Status:</strong> {viewTask.status}</p>
//             <p>
//               <strong>Project:</strong>{" "}
//               {projects.find((p) => p.id == viewTask.projectId)?.name}
//             </p>
//             <p>
//               <strong>Assigned:</strong>{" "}
//               {employees.find((e) => e.id == viewTask.assignedTo)?.name}
//             </p>

//             {viewTask.dueDate && (
//               <p><strong>Due:</strong> {viewTask.dueDate}</p>
//             )}

//             <button
//               onClick={() => setViewTask(null)}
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

// export default Tasks;

import React, { useEffect, useState } from "react";
import axios from "axios";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [viewTask, setViewTask] = useState(null);
  const [editTask, setEditTask] = useState(null);

  const [form, setForm] = useState({
    title: "",
    projectId: "",
    assignedTo: "",
    status: "To Do",
    dueDate: "",
  });

  // 🔥 SEE MORE
  const [showAll, setShowAll] = useState(false);
  const visibleTasks = showAll ? tasks : tasks.slice(0, 4);

  // 🔥 FETCH DATA
  const fetchData = async () => {
    const t = await axios.get("http://localhost:3000/tasks");
    const p = await axios.get("http://localhost:3000/projects");
    const e = await axios.get("http://localhost:3000/employees");

    setTasks(t.data);
    setProjects(p.data);
    setEmployees(e.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔥 HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 ADD TASK (NO LIMIT)
  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:3000/tasks", form);

    await axios.post("http://localhost:3000/notifications", {
      message: "New Task Assigned",
      userId: form.assignedTo,
    });

    setForm({
      title: "",
      projectId: "",
      assignedTo: "",
      status: "To Do",
      dueDate: "",
    });

    setShowModal(false);
    fetchData();
  };

  // 🔥 UPDATE TASK (NO LIMIT)
  const handleUpdate = async (e) => {
    e.preventDefault();

    await axios.put(
      `http://localhost:3000/tasks/${editTask.id}`,
      form
    );

    setEditTask(null);
    setShowModal(false);
    fetchData();
  };

  // 🔥 DELETE
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/tasks/${id}`);
    fetchData();
  };

  return (
    <div className="p-4 md:p-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
        <h1 className="text-2xl font-bold">Tasks</h1>

        <button
          onClick={() => {
            setForm({
              title: "",
              projectId: "",
              assignedTo: "",
              status: "To Do",
              dueDate: "",
            });
            setEditTask(null);
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full sm:w-auto"
        >
          + Add Task
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {visibleTasks.map((task) => (
          <div
            key={task.id}
            className="bg-white shadow p-4 rounded flex flex-col sm:flex-row justify-between gap-3"
          >
            <div>
              <h2 className="font-semibold text-lg">{task.title}</h2>

              <p className="text-sm text-gray-500">
                Project:{" "}
                {projects.find((p) => p.id == task.projectId)?.name}
              </p>

              <p className="text-sm text-gray-500">
                Assigned:{" "}
                {employees.find((e) => e.id == task.assignedTo)?.name}
              </p>

              <p className="text-sm">
                Status:{" "}
                <span className="font-semibold">{task.status}</span>
              </p>

              {task.dueDate && (
                <p className="text-xs text-gray-400">
                  Due: {task.dueDate}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setViewTask(task)}
                className="text-green-600 px-3 py-1"
              >
                View
              </button>

              <button
                onClick={() => {
                  setEditTask(task);
                  setForm(task);
                  setShowModal(true);
                }}
                className="text-yellow-600 px-3 py-1"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(task.id)}
                className="text-red-600 px-3 py-1"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* SEE MORE */}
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

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
          <div className="bg-white p-6 rounded w-[90%] max-w-md">

            <h2 className="text-xl font-bold mb-4">
              {editTask ? "Edit Task" : "Add Task"}
            </h2>

            <form
              onSubmit={editTask ? handleUpdate : handleSubmit}
              className="flex flex-col gap-3"
            >
              <input
                type="text"
                name="title"
                placeholder="Task Title"
                value={form.title}
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <select
                name="projectId"
                value={form.projectId}
                onChange={handleChange}
                className="border p-2 rounded"
              >
                <option value="">Select Project</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>

              {/* 🔥 FULL EMPLOYEE LIST */}
              <select
                name="assignedTo"
                value={form.assignedTo}
                onChange={handleChange}
                className="border p-2 rounded"
              >
                <option value="">Assign To</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name}
                  </option>
                ))}
              </select>

              <input
                type="date"
                name="dueDate"
                value={form.dueDate || ""}
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <div className="flex gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditTask(null);
                  }}
                  className="bg-gray-400 text-white px-3 py-1 rounded w-full"
                >
                  Cancel
                </button>

                <button className="bg-blue-600 text-white px-3 py-1 rounded w-full">
                  {editTask ? "Update" : "Save"}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* VIEW */}
      {viewTask && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
          <div className="bg-white p-6 rounded w-[90%] max-w-md">

            <h2 className="text-xl font-bold mb-4">Task Details</h2>

            <p><strong>Title:</strong> {viewTask.title}</p>
            <p><strong>Status:</strong> {viewTask.status}</p>

            <p>
              <strong>Project:</strong>{" "}
              {projects.find((p) => p.id == viewTask.projectId)?.name}
            </p>

            <p>
              <strong>Assigned:</strong>{" "}
              {employees.find((e) => e.id == viewTask.assignedTo)?.name}
            </p>

            {viewTask.dueDate && (
              <p><strong>Due:</strong> {viewTask.dueDate}</p>
            )}

            <button
              onClick={() => setViewTask(null)}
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

export default Tasks;