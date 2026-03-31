import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = ({ setUser }) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin@gmail.com");
  const [password, setPassword] = useState("123");

const handleLogin = async (e) => {
  e.preventDefault();

  const res = await axios.get("http://localhost:3000/employees");
  const rolesRes = await axios.get("http://localhost:3000/roles");

  const user = res.data.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    alert("Invalid credentials");
    return;
  }

  const role = rolesRes.data.find(r => r.id == user.roleId);

  localStorage.setItem("user", JSON.stringify(user));
  setUser(user);

  // ✅ UPDATED REDIRECT
  if (role?.name === "Admin") {
    navigate("/admin/roles");
  } else {
    navigate("/user/tasks");
  }
};

  return (
    <div className="flex items-center justify-center h-screen ">
      
      <div className="bg-white p-8 rounded-2xl shadow-lg w-80">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          
          <input
            type="email"
            placeholder="Email"
            value={email}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition">
            Login
          </button>
        </form>

      </div>

    </div>
  );
};

export default Login;