import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/authContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg px-8 py-4 flex justify-between items-center text-white">
      <Link
        to="/dashboard"
        className="text-2xl font-extrabold tracking-wide hover:text-gray-200 transition"
      >
        CV Builder
      </Link>

      <div className="flex items-center gap-6">
        {user && (
          <span className="text-gray-100 text-lg font-medium">
            Hi,{" "}
            <span className="font-semibold">
              {user.username?.charAt(0).toUpperCase() + user.username?.slice(1)}
            </span>
          </span>
        )}

        {user ? (
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow transition duration-200"
          >
            Logout
          </button>
        ) : (
          ""
        )}
      </div>
    </nav>
  );
};

export default Navbar;
