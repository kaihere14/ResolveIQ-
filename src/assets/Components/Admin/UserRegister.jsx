import React, { useEffect, useState } from 'react';
import { UserPlus, Eye, EyeOff, Mail, User, Lock, CheckCircle, AlertCircle } from 'lucide-react';

import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UserRegister = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    role:'user'
  });
  
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userData,setUserData] = useState([])

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear errors when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const fetchUsers = async ()=>{
    try {
      const response = await axios.get("http://localhost:3000/api/users/fetchUser")
      setUserData(response.data.data.slice().reverse());
    } catch (error) {
      setUserData([{username:`failed to fetch data : ${error}` }])
    }
  }

  useEffect(()=>{
    fetchUsers()
  },[])

  useEffect(()=>{
    console.log(userData)
  },[userData])

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const respone = await axios.post("http://localhost:3000/api/users/register",formData)
      console.log(respone)
      setIsSubmitting(false)
      toast.success(`User "${formData.username}" has been successfully created!`);
      setFormData({ username: '', email: '', password: '', role: 'user' });
      fetchUsers()
    } catch (error) {
      setIsSubmitting(false)
      toast.error(error.response.data.message || 'Failed to create user. Please try again.');
    }
  };

  return (
    <div>
      <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex'>
        
        {/* Registration Section */}
        <div className="register w-1/2 flex justify-center items-center p-8">
          <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-lg border border-gray-100/50 backdrop-blur-sm">
            
            {/* Header */}
            <div className="text-center mb-10">
              <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                <UserPlus className="text-white" size={28} />
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-3">Add New User</h2>
              <p className="text-gray-500 text-lg">Create a new user account</p>
            </div>

            {/* Form */}
            <div className='flex flex-col space-y-8'>
              
              {/* Username Field */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Username</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                  <input 
                    type="text" 
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder='Enter username'
                    className={`w-full pl-12 pr-5 py-4 border-2 rounded-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-100 text-gray-700 placeholder-gray-400 ${
                      errors.username 
                        ? 'border-red-400 bg-red-50 focus:border-red-500' 
                        : formData.username 
                          ? 'border-emerald-400 bg-emerald-50 focus:border-emerald-500' 
                          : 'border-gray-200 bg-gray-50 hover:border-gray-300 focus:border-blue-500 hover:bg-white focus:bg-white'
                    }`}
                  />
                </div>
                {errors.username && (
                  <div className="flex items-center gap-2 mt-3 text-red-600 text-sm">
                    <AlertCircle size={16} className="flex-shrink-0" />
                    {errors.username}
                  </div>
                )}
              </div>

              {/* Password Field */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder='Enter password'
                    className={`w-full pl-12 pr-14 py-4 border-2 rounded-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-100 text-gray-700 placeholder-gray-400 ${
                      errors.password 
                        ? 'border-red-400 bg-red-50 focus:border-red-500' 
                        : formData.password 
                          ? 'border-emerald-400 bg-emerald-50 focus:border-emerald-500' 
                          : 'border-gray-200 bg-gray-50 hover:border-gray-300 focus:border-blue-500 hover:bg-white focus:bg-white'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <div className="flex items-center gap-2 mt-3 text-red-600 text-sm">
                    <AlertCircle size={16} className="flex-shrink-0" />
                    {errors.password}
                  </div>
                )}
              </div>

              {/* Email Field */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder='Enter email'
                    className={`w-full pl-12 pr-5 py-4 border-2 rounded-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-100 text-gray-700 placeholder-gray-400 ${
                      errors.email 
                        ? 'border-red-400 bg-red-50 focus:border-red-500' 
                        : formData.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
                          ? 'border-emerald-400 bg-emerald-50 focus:border-emerald-500' 
                          : 'border-gray-200 bg-gray-50 hover:border-gray-300 focus:border-blue-500 hover:bg-white focus:bg-white'
                    }`}
                  />
                </div>
                {errors.email && (
                  <div className="flex items-center gap-2 mt-3 text-red-600 text-sm">
                    <AlertCircle size={16} className="flex-shrink-0" />
                    {errors.email}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white py-4 px-8 rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 active:translate-y-0 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating User...
                  </>
                ) : (
                  <>
                    <UserPlus size={22} />
                    Add User
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* All Users Section */}
        <div className="all_Users w-1/2 flex items-center justify-center p-8">
            <div className="bg-white rounded-3xl shadow-2xl h-full w-full border border-gray-100/50 backdrop-blur-sm overflow-hidden flex flex-col ">
              
              {/* Header */}
              <div className="bg-gradient-to-br from-slate-600 via-slate-700 to-gray-800 px-8 py-10 text-center">
                <div className="bg-white/20 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <User className="text-white" size={32} />
                </div>
                <h3 className="text-3xl font-bold text-white mb-3">All Users</h3>
                <p className="text-slate-200 text-lg">Registered user accounts</p>
              </div>

              {/* Scrollable user list */}
              <div className="p-8 bg-gray-50/50 flex-1">
                <div className="h-96 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                  {userData.map((data) => (
                    <div
                      key={data.id}
                      className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:scale-[1.02]"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                          <User className="text-white" size={20} />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-gray-800 text-lg mb-1">
                            {data.username || "Unknown User"}
                          </p>
                          {data.email && (
                            <p className="text-sm text-gray-500 mb-1">{data.email}</p>
                          )}
                        </div>
                        <div className="flex-shrink-0">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              data.role === "admin"
                                ? "bg-purple-100 text-purple-700 border border-purple-200"
                                : "bg-blue-100 text-blue-700 border border-blue-200"
                            }`}
                          >
                            {data.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

      </div>
      
      <ToastContainer />
      
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  )
}

export default UserRegister