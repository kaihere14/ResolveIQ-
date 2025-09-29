import React, { useEffect, useState } from 'react';
import { UserPlus, Eye, EyeOff, Mail, User, Lock, AlertCircle, Shield, UserCheck, Settings } from 'lucide-react';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios"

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
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear errors when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const fetchUsers = async ()=>{
    const accessToken = localStorage.getItem("accessToken")
    try {
      const response = await axios.get("https://resolvebackend.vercel.app/api/users/fetchUser",{
        headers:{
          Authorization: `Bearer ${accessToken}`,
        }
      })
      setUserData(response.data.data.slice().reverse());
      setIsLoadingUsers(false);
    } catch (error) {
      setUserData([{username:`failed to fetch data : ${error}` }])
      setIsLoadingUsers(false);
    }
  }

  useEffect(()=>{
    fetchUsers()
  },[])

  useEffect(()=>{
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
      const response = await fetch("https://resolvebackend.vercel.app/api/users/register", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create user');
      }
      
      const result = await response.json();
      setIsSubmitting(false);
      
      // Show success message (you can replace with your toast)
      toast.success(`User "${formData.username}" has been successfully created!`);
      
      setFormData({ username: '', email: '', password: '', role: 'user' });
      fetchUsers();
    } catch (error) {
      setIsSubmitting(false);
      // Show error message (you can replace with your toast)
      toast.error(error.message || 'Failed to create user. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50">
      <div className='flex flex-col lg:flex-row min-h-screen'>
        
        {/* Registration Section */}
        <div className="w-full lg:w-1/2 flex justify-center items-center p-4 lg:p-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-10 w-full max-w-lg border border-gray-200">
            
            {/* Header */}
            <div className="text-center mb-8">
              <div className="bg-gradient-to-r from-slate-600 to-slate-700 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <UserPlus className="text-white" size={24} />
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Add New User</h2>
              <p className="text-slate-600">Create a new user account</p>
            </div>

            {/* Form */}
            <div className='flex flex-col space-y-6'>
              
              {/* Username Field */}
              <div className="relative">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Username</label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-slate-600 transition-colors" size={18} />
                  <input 
                    type="text" 
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder='Enter username'
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-200 text-slate-700 placeholder-slate-400 ${
                      errors.username 
                          ? 'border-red-300 bg-red-50 focus:border-red-400' 
                        : formData.username 
                          ? 'border-green-300 bg-green-50 focus:border-green-400' 
                          : 'border-slate-300 bg-white hover:border-slate-400 focus:border-slate-500'
                    }`}
                  />
                </div>
                {errors.username && (
                  <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                    <AlertCircle size={14} className="flex-shrink-0" />
                    {errors.username}
                  </div>
                )}
              </div>

              {/* Email Field */}
              <div className="relative">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-slate-600 transition-colors" size={18} />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder='Enter email'
                    className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-200 text-slate-700 placeholder-slate-400 ${
                      errors.email 
                        ? 'border-red-300 bg-red-50 focus:border-red-400' 
                        : formData.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
                          ? 'border-green-300 bg-green-50 focus:border-green-400' 
                          : 'border-slate-300 bg-white hover:border-slate-400 focus:border-slate-500'
                    }`}
                  />
                </div>
                {errors.email && (
                  <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                    <AlertCircle size={14} className="flex-shrink-0" />
                    {errors.email}
                  </div>
                )}
              </div>

              {/* Password Field */}
              <div className="relative">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-slate-600 transition-colors" size={18} />
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder='Enter password'
                    className={`w-full pl-10 pr-12 py-3 border-2 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-200 text-slate-700 placeholder-slate-400 ${
                      errors.password 
                        ? 'border-red-300 bg-red-50 focus:border-red-400' 
                        : formData.password 
                          ? 'border-green-300 bg-green-50 focus:border-green-400' 
                          : 'border-slate-300 bg-white hover:border-slate-400 focus:border-slate-500'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                    <AlertCircle size={14} className="flex-shrink-0" />
                    {errors.password}
                  </div>
                )}
              </div>

              {/* Role Selection Field */}
              <div className="relative">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Role</label>
                <div className="grid grid-cols-3 gap-3">
                  {/* User Role Option */}
                  <div 
                    onClick={() => setFormData(prev => ({ ...prev, role: 'user' }))}
                    className={`cursor-pointer border-2 rounded-lg p-3 transition-all duration-200 ${
                      formData.role === 'user'
                        ? 'border-blue-400 bg-blue-50 shadow-sm'
                        : 'border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex flex-col items-center text-center">
                      <UserCheck 
                        className={`mb-2 ${
                          formData.role === 'user' ? 'text-blue-600' : 'text-slate-500'
                        }`} 
                        size={18} 
                      />
                      <span 
                        className={`text-sm font-medium ${
                          formData.role === 'user' ? 'text-blue-700' : 'text-slate-700'
                        }`}
                      >
                        User
                      </span>
                      <span 
                        className={`text-xs ${
                          formData.role === 'user' ? 'text-blue-600' : 'text-slate-500'
                        }`}
                      >
                        Standard
                      </span>
                    </div>
                  </div>

                  {/* Technician Role Option */}
                  <div 
                    onClick={() => setFormData(prev => ({ ...prev, role: 'technician' }))}
                    className={`cursor-pointer border-2 rounded-lg p-3 transition-all duration-200 ${
                      formData.role === 'technician'
                        ? 'border-green-400 bg-green-50 shadow-sm'
                        : 'border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex flex-col items-center text-center">
                      <Settings 
                        className={`mb-2 ${
                          formData.role === 'technician' ? 'text-green-600' : 'text-slate-500'
                        }`} 
                        size={18} 
                      />
                      <span 
                        className={`text-sm font-medium ${
                          formData.role === 'technician' ? 'text-green-700' : 'text-slate-700'
                        }`}
                      >
                        Technician
                      </span>
                      <span 
                        className={`text-xs ${
                          formData.role === 'technician' ? 'text-green-600' : 'text-slate-500'
                        }`}
                      >
                        Technical
                      </span>
                    </div>
                  </div>

                  {/* Admin Role Option */}
                  <div 
                    onClick={() => setFormData(prev => ({ ...prev, role: 'admin' }))}
                    className={`cursor-pointer border-2 rounded-lg p-3 transition-all duration-200 ${
                      formData.role === 'admin'
                        ? 'border-purple-400 bg-purple-50 shadow-sm'
                        : 'border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex flex-col items-center text-center">
                      <Shield 
                        className={`mb-2 ${
                          formData.role === 'admin' ? 'text-purple-600' : 'text-slate-500'
                        }`} 
                        size={18} 
                      />
                      <span 
                        className={`text-sm font-medium ${
                          formData.role === 'admin' ? 'text-purple-700' : 'text-slate-700'
                        }`}
                      >
                        Admin
                      </span>
                      <span 
                        className={`text-xs ${
                          formData.role === 'admin' ? 'text-purple-600' : 'text-slate-500'
                        }`}
                      >
                        Full access
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white py-3 px-6 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating User...
                  </>
                ) : (
                  <>
                    <UserPlus size={18} />
                    Add User
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* All Users Section */}
        <div className="w-full lg:w-1/2  flex items-center justify-center p-4 lg:p-8">
          <div className="rounded-2xl shadow-xl w-full bg-white border border-gray-200 flex flex-col" style={{height: '774px'}}>
            
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-600 to-slate-700 px-6 py-8 text-center flex-shrink-0 rounded-t-2xl">
              <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <User className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">All Users</h3>
              <p className="text-slate-200">Registered user accounts</p>
            </div>

            {/* Scrollable user list */}
            <div className="p-6 flex-1 overflow-hidden">
              <div className="h-full overflow-y-auto space-y-4 pr-2 custom-scrollbar" data-lenis-prevent>
                {isLoadingUsers ? (
                  <div className="flex flex-col items-center justify-center h-full">
                    <div className="w-8 h-8 border-4 border-slate-300 border-t-slate-600 rounded-full animate-spin"></div>
                    <span className="mt-2 text-slate-500">Loading users...</span>
                  </div>
                ) : userData.length > 0 ? (
                  userData.map((data, index) => (
                    <div
                      key={data.id || index}
                      className="bg-slate-50 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-200 group hover:bg-slate-100"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-slate-500 to-slate-600 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow flex-shrink-0">
                          <User className="text-white" size={16} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-slate-800 text-base mb-1 truncate">
                            {data.username || "Unknown User"}
                          </p>
                          {data.email && (
                            <p className="text-sm text-slate-600 truncate">{data.email}</p>
                          )}
                        </div>
                        <div className="flex-shrink-0">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              data.role === "admin"
                                ? "bg-purple-100 text-purple-700 border border-purple-200"
                                : data.role === "technician"
                                ? "bg-green-100 text-green-700 border border-green-200"
                                : "bg-blue-100 text-blue-700 border border-blue-200"
                            }`}
                          >
                            {data.role || 'user'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-slate-500">No users found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="right">
        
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