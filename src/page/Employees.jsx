





// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Employees = () => {
//   const [employees, setEmployees] = useState([]);
//   const [roles, setRoles] = useState([]);

//   const [showModal, setShowModal] = useState(false);
//   const [viewEmp, setViewEmp] = useState(null);
//   const [editEmp, setEditEmp] = useState(null);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     roleId: "",
//   });

//   // 🔥 Fetch data
//   const fetchRoles = async () => {
//     const res = await axios.get("http://localhost:3000/roles");
//     setRoles(res.data);
//   };

//   const fetchEmployees = async () => {
//     const res = await axios.get("http://localhost:3000/employees");
//     setEmployees(res.data);
//   };

//   useEffect(() => {
//     fetchRoles();
//     fetchEmployees();
//   }, []);

//   // 🔥 Input change
//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // 🔥 Add Employee
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await axios.post("http://localhost:3000/employees", form);

//     setForm({ name: "", email: "", password: "", roleId: "" });
//     setShowModal(false);
//     fetchEmployees();
//   };

//   // 🔥 Update Employee
//   const handleUpdate = async (e) => {
//     e.preventDefault();

//     await axios.put(
//       `http://localhost:3000/employees/${editEmp.id}`,
//       form
//     );

//     setEditEmp(null);
//     setShowModal(false);
//     fetchEmployees();
//   };

//   // 🔥 Delete
//   const handleDelete = async (id) => {
//     await axios.delete(`http://localhost:3000/employees/${id}`);
//     fetchEmployees();
//   };

//   return (
//     <div className="p-4 md:p-6">

//       {/* 🔥 HEADER */}
//       <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
//         <h1 className="text-2xl font-bold">Employees</h1>

//         <button
//           onClick={() => {
//             setForm({ name: "", email: "", password: "", roleId: "" });
//             setEditEmp(null);
//             setShowModal(true);
//           }}
//           className="bg-green-500 text-white px-4 py-2 rounded w-full sm:w-auto"
//         >
//           + Add Employee
//         </button>
//       </div>

//       {/* 🔥 LIST */}
//       <div className="space-y-3">
//         {employees.map((emp) => (
//           <div
//             key={emp.id}
//             className="bg-white shadow p-4 rounded flex flex-col sm:flex-row justify-between gap-3"
//           >
//             <div>
//               <h2 className="font-semibold text-lg">{emp.name}</h2>
//               <p className="text-sm text-gray-500">
//                 {emp.email}
//               </p>
//               <p className="text-sm text-gray-500">
//                 Role:{" "}
//                 {roles.find((r) => r.id == emp.roleId)?.name || "No Role"}
//               </p>
//             </div>

//             <div className="flex flex-wrap gap-2">
//               <button
//                 onClick={() => setViewEmp(emp)}
//                 className="bg-blue-500 text-white px-3 py-1 rounded"
//               >
//                 View
//               </button>

//               <button
//                 onClick={() => {
//                   setEditEmp(emp);
//                   setForm({
//                     ...emp,
//                     password: emp.password || "",
//                   });
//                   setShowModal(true);
//                 }}
//                 className="bg-yellow-400 text-white px-3 py-1 rounded"
//               >
//                 Edit
//               </button>

//               <button
//                 onClick={() => handleDelete(emp.id)}
//                 className="bg-red-500 text-white px-3 py-1 rounded"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* 🔥 ADD / EDIT MODAL */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
//           <div className="bg-white p-6 rounded w-[90%] max-w-md shadow-lg">

//             <h2 className="text-xl font-bold mb-4">
//               {editEmp ? "Edit Employee" : "Add Employee"}
//             </h2>

//             <form
//               onSubmit={editEmp ? handleUpdate : handleSubmit}
//               className="flex flex-col gap-3"
//             >
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Name"
//                 value={form.name}
//                 onChange={handleChange}
//                 className="border p-2 rounded w-full"
//               />

//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email"
//                 value={form.email}
//                 onChange={handleChange}
//                 className="border p-2 rounded w-full"
//               />

//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={form.password}
//                 onChange={handleChange}
//                 className="border p-2 rounded w-full"
//               />

//               <select
//                 name="roleId"
//                 value={form.roleId}
//                 onChange={handleChange}
//                 className="border p-2 rounded w-full"
//               >
//                 <option value="">Select Role</option>
//                 {roles.map((role) => (
//                   <option key={role.id} value={role.id}>
//                     {role.name}
//                   </option>
//                 ))}
//               </select>

//               <div className="flex justify-between mt-3 gap-2">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setShowModal(false);
//                     setEditEmp(null);
//                   }}
//                   className="bg-gray-400 text-white px-3 py-1 rounded w-full"
//                 >
//                   Cancel
//                 </button>

//                 <button className="bg-green-500 text-white px-3 py-1 rounded w-full">
//                   {editEmp ? "Update" : "Save"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* 🔥 VIEW MODAL */}
//       {viewEmp && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
//           <div className="bg-white p-6 rounded w-[90%] max-w-md shadow-lg">

//             <h2 className="text-xl font-bold mb-4">
//               Employee Details
//             </h2>

//             <p><strong>Name:</strong> {viewEmp.name}</p>
//             <p><strong>Email:</strong> {viewEmp.email}</p>
//             <p>
//               <strong>Role:</strong>{" "}
//               {roles.find((r) => r.id == viewEmp.roleId)?.name}
//             </p>

//             <button
//               onClick={() => setViewEmp(null)}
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

// export default Employees;




import React, { useEffect, useState } from "react";
import axios from "axios";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [roles, setRoles] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [viewEmp, setViewEmp] = useState(null);
  const [editEmp, setEditEmp] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    roleId: "",
  });

  // 🔥 SEE MORE STATE
  const [showAll, setShowAll] = useState(false);

  const visibleEmployees = showAll
    ? employees
    : employees.slice(0, 4);

  // 🔥 Fetch data
  const fetchRoles = async () => {
    const res = await axios.get("http://localhost:3000/roles");
    setRoles(res.data);
  };

  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:3000/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchRoles();
    fetchEmployees();
  }, []);

  // 🔥 Input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 Add Employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:3000/employees", form);

    setForm({ name: "", email: "", password: "", roleId: "" });
    setShowModal(false);
    fetchEmployees();
  };

  // 🔥 Update Employee
  const handleUpdate = async (e) => {
    e.preventDefault();

    await axios.put(
      `http://localhost:3000/employees/${editEmp.id}`,
      form
    );

    setEditEmp(null);
    setShowModal(false);
    fetchEmployees();
  };

  // 🔥 Delete
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/employees/${id}`);
    fetchEmployees();
  };

  return (
    <div className="p-4 md:p-6">

      {/* 🔥 HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
        <h1 className="text-2xl font-bold">Employees</h1>

        <button
          onClick={() => {
            setForm({ name: "", email: "", password: "", roleId: "" });
            setEditEmp(null);
            setShowModal(true);
          }}
          className="bg-green-500 text-white px-4 py-2 rounded w-full sm:w-auto"
        >
          + Add Employee
        </button>
      </div>

      {/* 🔥 LIST */}
      <div className="space-y-3">
        {visibleEmployees.map((emp) => (
          <div
            key={emp.id}
            className="bg-white shadow p-4 rounded flex flex-col sm:flex-row justify-between gap-3"
          >
            <div>
              <h2 className="font-semibold text-lg">{emp.name}</h2>
              <p className="text-sm text-gray-500">{emp.email}</p>
              <p className="text-sm text-gray-500">
                Role:{" "}
                {roles.find((r) => r.id == emp.roleId)?.name || "No Role"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setViewEmp(emp)}
                className=" text-green-600 px-3 py-1 rounded"
              >
                View
              </button>

              <button
                onClick={() => {
                  setEditEmp(emp);
                  setForm({ ...emp, password: emp.password || "" });
                  setShowModal(true);
                }}
                className=" text-yellow-600 px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(emp.id)}
                className=" text-red-600 px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 🔥 SEE MORE BUTTON */}
      {employees.length > 4 && (
        <div className="text-center mt-4">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-blue-600 font-semibold hover:underline"
          >
            {showAll ? "Show Less" : "See More"}
          </button>
        </div>
      )}

      {/* 🔥 ADD / EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
          <div className="bg-white p-6 rounded w-[90%] max-w-md shadow-lg">

            <h2 className="text-xl font-bold mb-4">
              {editEmp ? "Edit Employee" : "Add Employee"}
            </h2>

            <form
              onSubmit={editEmp ? handleUpdate : handleSubmit}
              className="flex flex-col gap-3"
            >
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />

              <select
                name="roleId"
                value={form.roleId}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              >
                <option value="">Select Role</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>

              <div className="flex justify-between mt-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditEmp(null);
                  }}
                  className="bg-gray-400 text-white px-3 py-1 rounded w-full"
                >
                  Cancel
                </button>

                <button className="bg-green-500 text-white px-3 py-1 rounded w-full">
                  {editEmp ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🔥 VIEW MODAL */}
      {viewEmp && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-3">
          <div className="bg-white p-6 rounded w-[90%] max-w-md shadow-lg">

            <h2 className="text-xl font-bold mb-4">
              Employee Details
            </h2>

            <p><strong>Name:</strong> {viewEmp.name}</p>
            <p><strong>Email:</strong> {viewEmp.email}</p>
            <p>
              <strong>Role:</strong>{" "}
              {roles.find((r) => r.id == viewEmp.roleId)?.name}
            </p>

            <button
              onClick={() => setViewEmp(null)}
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

export default Employees;