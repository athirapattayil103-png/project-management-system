// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Login = ({ setUser }) => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       alert("Enter all fields");
//       return;
//     }

//     try {
//       // 🔥 CHECK ADMIN FIRST
//       const adminRes = await axios.get("http://localhost:3000/admins");

//       const admin = adminRes.data.find(
//         (a) => a.email === email && a.password === password
//       );

//       if (admin) {
//         localStorage.setItem("user", JSON.stringify(admin));
//         setUser(admin);

//         navigate("/admin/roles");
//         return;
//       }

//       // 🔥 CHECK EMPLOYEE
//       const empRes = await axios.get("http://localhost:3000/employees");

//       const user = empRes.data.find(
//         (u) => u.email === email && u.password === password
//       );

//       if (!user) {
//         alert("Invalid credentials");
//         return;
//       }

//       localStorage.setItem("user", JSON.stringify(user));
//       setUser(user);

//       navigate("/user/tasks");

//     } catch (err) {
//       console.log(err);
//       alert("Server error");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-100">
      
//       <div className="bg-white p-8 rounded-xl shadow w-80">

//         <h2 className="text-xl font-bold mb-4 text-center">
//           Login
//         </h2>

//         <form onSubmit={handleLogin} className="flex flex-col gap-3">

//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border p-2 rounded"
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="border p-2 rounded"
//           />

//           <button className="bg-blue-500 text-white py-2 rounded">
//             Login
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;


import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = ({ setUser }) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Enter all fields");
      return;
    }

    try {
      // 🔥 CHECK ADMIN FIRST
      const adminRes = await axios.get("http://localhost:3000/admins");

      const admin = adminRes.data.find(
        (a) => a.email === email && a.password === password
      );

      if (admin) {
        localStorage.setItem("user", JSON.stringify(admin));
        setUser(admin);
        toast.success("Welcome Admin!");
        navigate("/admin/roles");
        return;
      }

      // 🔥 CHECK EMPLOYEE
      const empRes = await axios.get("http://localhost:3000/employees");

      const user = empRes.data.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        toast.error("Invalid credentials");
        return;
      }

      localStorage.setItem("user", JSON.stringify(user));
      setUser(user);
      toast.success("Login Successful!");
      navigate("/user/tasks");

    } catch (err) {
      console.log(err);
      toast.error("Server error");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      
      <div className="bg-white p-8 rounded-xl shadow w-80">

        <h2 className="text-xl font-bold mb-4 text-center">
          Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-3">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 rounded"
          />

          <button className="bg-blue-500 text-white py-2 rounded">
            Login
          </button>

        </form>
      </div>
    </div>
  );
};

export default Login;