import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo / Title */}
        <h1 className="text-xl font-bold text-blue-600">
          <Link to="/">MERN Authenticated</Link>
        </h1>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <Link
            to="/login"
            className="text-gray-600 hover:text-blue-500 transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-blue-500 text-white px-4 py-1.5 rounded-lg hover:bg-blue-600 transition"
          >
            Signup
          </Link>

          {/* User Icon (future use) */}
          <FaUserCircle className="text-2xl text-gray-500 cursor-pointer hover:text-blue-500" />
        </nav>

      </div>
    </header>
  );
};

export default Header;
