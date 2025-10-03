import React, { useState } from "react";
import { Eye, EyeOff, Layers } from "lucide-react";
import axios from "axios";
import { Navigate } from "react-router-dom";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      const response = await axios.post(
        "https://resolvebackend.vercel.app/api/users/login",
        formData
      );
      localStorage.setItem("accessToken", response.data.data.accessToken);
      localStorage.setItem("refreshToken", response.data.data.refreshToken);
      localStorage.setItem("role", response.data.data.role);
    } catch (error) {
      setError(error.response?.data?.message || "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setError("Please contact your administrator for assistance.");
  };

  const role = localStorage.getItem("role");
  if (role === "admin") {
    return <Navigate to="/admin/home" replace />;
  } else if (role === "user") {
    return <Navigate to="/user/home" replace />;
  } else if (role === "technician") {
    return <Navigate to="/technician/home" replace />;
  } else {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4">
        {/* Main Container */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 w-full max-w-md border border-gray-200 animate-[slideIn_0.8s_ease] hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Layers className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600">
              Enter your credentials provided by administrator
            </p>
          </div>

          {/* Login Form */}
          <div className="space-y-6 animate-[fadeInUp_0.6s_ease]">
            {/* Username Field */}
            <div className="group">
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-0 focus:border-black transition-all duration-200 bg-white placeholder-gray-400 group-hover:-translate-y-0.5 focus:shadow-lg focus:shadow-black/10"
                placeholder="Enter your username"
              />
            </div>

            {/* Password Field */}
            <div className="group">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-0 focus:border-black transition-all duration-200 bg-white placeholder-gray-400 group-hover:-translate-y-0.5 focus:shadow-lg focus:shadow-black/10"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={togglePassword}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm text-gray-900 absolute right-10 hover:text-black font-medium transition-colors"
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-gray-300 active:scale-95
              ${
                loading
                  ? "bg-gray-600 text-gray-200 cursor-not-allowed"
                  : "bg-black text-white hover:bg-gray-900 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20"
              }`}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </div>

          {/* Error Toast */}
          {error && (
            <div className="mt-6 bg-red-600 text-white text-sm px-4 py-3 rounded-lg shadow-md animate-[slideInRight_0.3s_ease]">
              {error}
            </div>
          )}
        </div>

        {/* Animations */}
        <style jsx>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(30px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @keyframes slideInRight {
            from {
              opacity: 0;
              transform: translateX(100%);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}</style>
      </div>
    );
  }
}
