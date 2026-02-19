import { useState } from "react";
import { useDispatch } from "react-redux";
import { setTasks } from "../redux/taskSlice";
import api from "../services/axiosInstance";

const TaskForm = () => {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      // ✅ Correct route
      await api.post("/tasks", { title });

      // ✅ Fetch updated tasks
      const { data } = await api.get("/tasks");
      dispatch(setTasks(data));

      setTitle("");
    } catch (error) {
      console.log("Error adding task:", error.response?.data?.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <input
        type="text"
        placeholder="Enter new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
      />
      <button
        type="submit"
        className="bg-indigo-600 text-white px-6 rounded-xl hover:bg-indigo-700 transition"
      >
        Add
      </button>
    </form>
  );
};

export default TaskForm;
