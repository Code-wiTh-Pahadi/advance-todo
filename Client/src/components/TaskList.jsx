import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setTasks } from "../redux/taskSlice";
import api from "../services/axiosInstance";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const dispatch = useDispatch();
  const { tasks } = useSelector((state) => state.tasks);

  useEffect(() => {
    const fetchTasks = async () => {
      const { data } = await api.get("/todos");
      dispatch(setTasks(data));
    };
    fetchTasks();
  }, [dispatch]);

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;
