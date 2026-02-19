import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200">
      <Navbar />
      <div className="max-w-3xl mx-auto mt-12 bg-white p-10 rounded-3xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-8">
          Manage Your Tasks
        </h2>
        <TaskForm />
        <TaskList />
      </div>
    </div>
  );
};

export default Dashboard;

