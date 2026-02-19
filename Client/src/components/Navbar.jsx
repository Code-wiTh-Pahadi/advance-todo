import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { clearTasks } from "../redux/taskSlice";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearTasks());   // 👈 YEH IMPORTANT LINE
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-white text-xl font-bold">
          Advanced Todo
        </h1>
        <button
          onClick={handleLogout}
          className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
