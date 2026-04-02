




// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const UserProjects = () => {
//   const [projects, setProjects] = useState([]);
//   const [tasks, setTasks] = useState([]);
//   const [employees, setEmployees] = useState([]);

//   const [selectedProj, setSelectedProj] = useState(null);

//   const user = JSON.parse(localStorage.getItem("user"));

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     const p = await axios.get("http://localhost:3000/projects");
//     const t = await axios.get("http://localhost:3000/tasks");
//     const e = await axios.get("http://localhost:3000/employees");

//     // ✅ only projects where user is in team
//     const myProjects = p.data.filter((proj) =>
//       proj.team.includes(user.id)
//     );

//     setProjects(myProjects);
//     setTasks(t.data);
//     setEmployees(e.data);
//   };

//   return (
//     <div className="p-4 md:p-6">

//       <h1 className="text-2xl font-bold mb-4">My Projects</h1>

//       {/* 🔥 RESPONSIVE GRID */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

//         {projects.map((proj) => (
//           <div
//             key={proj.id}
//             onClick={() => setSelectedProj(proj)}
//             className="bg-white p-4 rounded shadow hover:shadow-lg transition cursor-pointer"
//           >
//             <h2 className="font-semibold text-lg">{proj.name}</h2>
//             <p className="text-sm text-gray-500">
//               {proj.description}
//             </p>
//           </div>
//         ))}

//       </div>

//       {/* 🔥 MODAL */}
//       {selectedProj && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">

//           <div className="bg-white p-6 rounded w-[90%] max-w-md shadow-lg max-h-[80vh] overflow-y-auto">

//             <h2 className="text-xl font-bold mb-3">
//               {selectedProj.name}
//             </h2>

//             <p className="text-gray-600 mb-3">
//               {selectedProj.description}
//             </p>

//             <h3 className="font-semibold mb-2">Team & Tasks</h3>

//             {selectedProj.team.map((id) => {
//               const emp = employees.find((e) => e.id == id);

//               const empTasks = tasks.filter(
//                 (t) =>
//                   t.projectId == selectedProj.id &&
//                   t.assignedTo == id
//               );

//               return (
//                 <div
//                   key={id}
//                   className="mb-3 border p-2 rounded"
//                 >
//                   <p className="font-semibold">{emp?.name}</p>

//                   {empTasks.length === 0 ? (
//                     <p className="text-sm text-gray-400">
//                       No tasks assigned
//                     </p>
//                   ) : (
//                     empTasks.map((t) => (
//                       <p key={t.id} className="text-sm">
//                         • {t.title} ({t.status})
//                       </p>
//                     ))
//                   )}
//                 </div>
//               );
//             })}

//             <button
//               onClick={() => setSelectedProj(null)}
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

// export default UserProjects;




import React, { useEffect, useState } from "react";
import axios from "axios";

const UserProjects = () => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [selectedProj, setSelectedProj] = useState(null);

  // 🔥 SEE MORE
  const [showAll, setShowAll] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const visibleProjects = showAll
    ? projects
    : projects.slice(0, 4);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const p = await axios.get("http://localhost:3000/projects");
    const t = await axios.get("http://localhost:3000/tasks");
    const e = await axios.get("http://localhost:3000/employees");

    const myProjects = p.data.filter((proj) =>
      proj.team.includes(user.id)
    );

    setProjects(myProjects);
    setTasks(t.data);
    setEmployees(e.data);
  };

  return (
    <div className="p-4 md:p-6">

      <h1 className="text-2xl font-bold mb-4">My Projects</h1>

      {/* 🔥 GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleProjects.map((proj) => (
          <div
            key={proj.id}
            onClick={() => setSelectedProj(proj)}
            className="bg-white p-4 rounded shadow hover:shadow-lg transition cursor-pointer"
          >
            <h2 className="font-semibold text-lg">{proj.name}</h2>
            <p className="text-sm text-gray-500">
              {proj.description}
            </p>
          </div>
        ))}
      </div>

      {/* 🔥 SEE MORE */}
      {projects.length > 4 && (
        <div className="text-center mt-4">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-blue-600 font-semibold hover:underline"
          >
            {showAll ? "Show Less" : "See More"}
          </button>
        </div>
      )}

      {/* 🔥 MODAL */}
      {selectedProj && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">

          <div className="bg-white p-6 rounded w-[90%] max-w-md shadow-lg max-h-[80vh] overflow-y-auto">

            <h2 className="text-xl font-bold mb-3">
              {selectedProj.name}
            </h2>

            <p className="text-gray-600 mb-3">
              {selectedProj.description}
            </p>

            <h3 className="font-semibold mb-2">Team & Tasks</h3>

            {selectedProj.team.map((id) => {
              const emp = employees.find((e) => e.id == id);

              const empTasks = tasks.filter(
                (t) =>
                  t.projectId == selectedProj.id &&
                  t.assignedTo == id
              );

              return (
                <div
                  key={id}
                  className="mb-3 border p-2 rounded"
                >
                  <p className="font-semibold">{emp?.name}</p>

                  {empTasks.length === 0 ? (
                    <p className="text-sm text-gray-400">
                      No tasks assigned
                    </p>
                  ) : (
                    empTasks.map((t) => (
                      <p key={t.id} className="text-sm">
                        • {t.title} ({t.status})
                      </p>
                    ))
                  )}
                </div>
              );
            })}

            <button
              onClick={() => setSelectedProj(null)}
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

export default UserProjects;