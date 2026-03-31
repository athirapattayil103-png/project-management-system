import React, { useEffect, useState } from "react";
import axios from "axios";

const UserPage = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  // Fetch data
  const fetchData = async () => {
    const t = await axios.get("http://localhost:3000/tasks");
    const p = await axios.get("http://localhost:3000/projects");

    // ✅ Only this user's tasks
    const myTasks = t.data.filter(
      (task) => task.assignedTo == user.id
    );

    setTasks(myTasks);
    setProjects(p.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Only status update allowed
  const handleStatusChange = async (id, newStatus) => {
    const task = tasks.find((t) => t.id === id);

    await axios.put(`http://localhost:3000/tasks/${id}`, {
      ...task,
      status: newStatus,
    });

    fetchData();
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        My Tasks
      </h1>

      {tasks.length === 0 && (
        <p className="text-gray-500">No tasks assigned</p>
      )}

      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-white shadow-md p-4 mb-3 rounded flex justify-between items-center"
        >
          <div>
            <h2 className="font-semibold">{task.title}</h2>

            <p className="text-sm text-gray-500">
              Project:{" "}
              {projects.find((p) => p.id == task.projectId)?.name}
            </p>
          </div>

          {/* 🔥 STATUS ONLY */}
          <div className="flex items-center gap-2">
            <span className="text-sm">Status:</span>

            <select
              value={task.status}
              onChange={(e) =>
                handleStatusChange(task.id, e.target.value)
              }
              className="border p-1 rounded"
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          </div>
        </div>
      ))}

    </div>
  );
};

export default UserPage;