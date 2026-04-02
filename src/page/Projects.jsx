



// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Projects = () => {
//   const [projects, setProjects] = useState([]);
//   const [employees, setEmployees] = useState([]);

//   const [showModal, setShowModal] = useState(false);
//   const [viewProj, setViewProj] = useState(null);
//   const [editProj, setEditProj] = useState(null);

//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     team: [],
//   });

//   useEffect(() => {
//     fetchEmployees();
//     fetchProjects();
//   }, []);

//   const fetchEmployees = async () => {
//     const res = await axios.get("http://localhost:3000/employees");
//     setEmployees(res.data);
//   };

//   const fetchProjects = async () => {
//     const res = await axios.get("http://localhost:3000/projects");
//     setProjects(res.data);
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleTeam = (e) => {
//     const value = e.target.value;

//     setForm((prev) => ({
//       ...prev,
//       team: prev.team.includes(value)
//         ? prev.team.filter((id) => id !== value)
//         : [...prev.team, value],
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     await axios.post("http://localhost:3000/projects", form);

//     for (let userId of form.team) {
//       await axios.post("http://localhost:3000/notifications", {
//         message: "You are assigned to a project",
//         userId,
//       });
//     }

//     setForm({ name: "", description: "", team: [] });
//     setShowModal(false);
//     fetchProjects();
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     await axios.put(
//       `http://localhost:3000/projects/${editProj.id}`,
//       form
//     );

//     setEditProj(null);
//     setShowModal(false);
//     fetchProjects();
//   };

//   const handleDelete = async (id) => {
//     await axios.delete(`http://localhost:3000/projects/${id}`);
//     fetchProjects();
//   };

//   return (
//     <div className="p-4 md:p-6">

//       <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
//         <h1 className="text-2xl font-bold">Projects</h1>

//         <button
//           onClick={() => {
//             setForm({ name: "", description: "", team: [] });
//             setEditProj(null);
//             setShowModal(true);
//           }}
//           className="bg-purple-500 text-white px-4 py-2 rounded w-full sm:w-auto"
//         >
//           + Add Project
//         </button>
//       </div>

//       {/* LIST */}
//       <div className="space-y-3">
//         {projects.map((proj) => (
//           <div
//             key={proj.id}
//             className="bg-white shadow p-4 rounded flex flex-col sm:flex-row justify-between gap-3"
//           >
//             <div>
//               <h2 className="font-semibold">{proj.name}</h2>
//               <p className="text-sm text-gray-500">
//                 {proj.team
//                   .map((id) => employees.find((e) => e.id == id)?.name)
//                   .join(", ")}
//               </p>
//             </div>

//             <div className="flex flex-wrap gap-2">
//               <button onClick={() => setViewProj(proj)} className="bg-blue-500 text-white px-3 py-1 rounded">View</button>
//               <button onClick={() => { setEditProj(proj); setForm(proj); setShowModal(true); }} className="bg-yellow-400 text-white px-3 py-1 rounded">Edit</button>
//               <button onClick={() => handleDelete(proj.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* MODAL */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
//           <div className="bg-white p-6 rounded w-[90%] max-w-md">

//             <form onSubmit={editProj ? handleUpdate : handleSubmit} className="flex flex-col gap-3">

//               <input name="name" value={form.name} onChange={handleChange} placeholder="Project Name" className="border p-2 rounded w-full"/>
//               <input name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-2 rounded w-full"/>

//               {employees.map(emp => (
//                 <label key={emp.id}>
//                   <input type="checkbox" value={emp.id} checked={form.team.includes(emp.id)} onChange={handleTeam}/>
//                   {emp.name}
//                 </label>
//               ))}

//               <button className="bg-green-500 text-white p-2 rounded w-full">
//                 Save
//               </button>
//             </form>

//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Projects;




import React, { useEffect, useState } from "react";
import axios from "axios";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [viewProj, setViewProj] = useState(null);
  const [editProj, setEditProj] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    team: [],
  });

  // 🔥 SEE MORE STATE
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? projects
    : projects.slice(0, 4);

  useEffect(() => {
    fetchEmployees();
    fetchProjects();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:3000/employees");
    setEmployees(res.data);
  };

  const fetchProjects = async () => {
    const res = await axios.get("http://localhost:3000/projects");
    setProjects(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTeam = (e) => {
    const value = e.target.value;

    setForm((prev) => ({
      ...prev,
      team: prev.team.includes(value)
        ? prev.team.filter((id) => id !== value)
        : [...prev.team, value],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:3000/projects", form);

    for (let userId of form.team) {
      await axios.post("http://localhost:3000/notifications", {
        message: "You are assigned to a project",
        userId,
      });
    }

    setForm({ name: "", description: "", team: [] });
    setShowModal(false);
    fetchProjects();
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    await axios.put(
      `http://localhost:3000/projects/${editProj.id}`,
      form
    );

    setEditProj(null);
    setShowModal(false);
    fetchProjects();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/projects/${id}`);
    fetchProjects();
  };

  return (
    <div className="p-4 md:p-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
        <h1 className="text-2xl font-bold">Projects</h1>

        <button
          onClick={() => {
            setForm({ name: "", description: "", team: [] });
            setEditProj(null);
            setShowModal(true);
          }}
          className="bg-purple-500 text-white px-4 py-2 rounded w-full sm:w-auto"
        >
          + Add Project
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {visibleProjects.map((proj) => (
          <div
            key={proj.id}
            className="bg-white shadow p-4 rounded flex flex-col sm:flex-row justify-between gap-3"
          >
            <div>
              <h2 className="font-semibold">{proj.name}</h2>
              <p className="text-sm text-gray-500">
                {proj.team
                  .map((id) => employees.find((e) => e.id == id)?.name)
                  .join(", ")}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setViewProj(proj)}
                className=" text-green-600 px-3 py-1 rounded"
              >
                View
              </button>

              <button
                onClick={() => {
                  setEditProj(proj);
                  setForm(proj);
                  setShowModal(true);
                }}
                className=" text-yellow-600 px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(proj.id)}
                className=" text-red-600 px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 🔥 SEE MORE BUTTON */}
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

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
          <div className="bg-white p-6 rounded w-[90%] max-w-md">

            <form
              onSubmit={editProj ? handleUpdate : handleSubmit}
              className="flex flex-col gap-3"
            >

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Project Name"
                className="border p-2 rounded w-full"
              />

              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Description"
                className="border p-2 rounded w-full"
              />

              {employees.map((emp) => (
                <label key={emp.id}>
                  <input
                    type="checkbox"
                    value={emp.id}
                    checked={form.team.includes(emp.id)}
                    onChange={handleTeam}
                  />
                  {emp.name}
                </label>
              ))}

              <button className="bg-green-500 text-white p-2 rounded w-full">
                Save
              </button>
            </form>

          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;