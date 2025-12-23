import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { useState } from "react";
import axios from "axios"
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {

  const navigate = useNavigate()

    const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [, setLoading] = useState(false);
  const [, setError] = useState("");

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const res = await axios.post("http://localhost:8002/auth/register", formData);

    // Axios responses have status codes and data
    if (res.status !== 201 && res.status !== 200) {
      setError(res.data.message || "Signup failed");
      toast.error(res.data.message || "Signup failed");
    } else {
      toast.success("Signup successful! Redirecting to login...");
      navigate("/login"); // Redirect to login page
    }
  } catch (err: any) {
    console.error(err);
    const message = err.response?.data?.message || "Something went wrong. Please try again.";
    setError(message);
    toast.error(message);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-5">
        
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Create Account
        </h2>

        {/* Name */}
        <div className="relative">
          <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={formData.name}
            onChange={handleChange}
            name="name"
            placeholder="Enter your name"
            className="w-full pl-10 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            className="w-full pl-10 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="password"
            name="password" onChange={handleChange}
            value={formData.password}
            placeholder="Password"
            className="w-full pl-10 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <Link to="/login" className="flex justify-center">
          <span className="text-blue-500 hover:underline">
            Already have an account?
          </span>
        </Link>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition duration-300 cursor-pointer"
        >
          Signup
        </button>
         <Link to="/" className="text-gray-600 hover:underline">
            Back to Home
          </Link>

      </form>
    </div>
  );
};

export default Signup;
