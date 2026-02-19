import { useDispatch } from "react-redux";
import { setTasks } from "../redux/taskSlice";
import api from "../services/axiosInstance";

const TaskItem = ({ task }) => {
  const dispatch = useDispatch();

  const handleDelete = async () => {
    await api.delete(`/tasks/${task._id}`);
    const { data } = await api.get("/tasks");
    dispatch(setTasks(data));
  };

  return (
    <div className="bg-gray-100 p-4 rounded-xl flex justify-between items-center shadow-sm hover:shadow-md transition">
      <span>{task.title}</span>
      <button
        onClick={handleDelete}
        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;
