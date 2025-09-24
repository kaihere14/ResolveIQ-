import React, { useState } from 'react';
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear errors when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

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
    } catch (error) {
      setIsSubmitting(false)
      toast.error(error.response.data.message || 'Failed to create user. Please try again.');
    }
   
  };

  return (
    <div>
      <div className='w-full h-screen flex justify-between items-center bg-gradient-to-br from-blue-50 to-indigo-100'>
        
        {/* Registration Section */}
        <div className="register w-1/2 flex justify-center items-center">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md mx-8 border border-gray-100">
            
            {/* Header */}
            <div className="text-center mb-8">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <UserPlus className="text-white" size={24} />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Add New User</h2>
              <p className="text-gray-600">Create a new user account</p>
            </div>

            {/* Form */}
            <div className='flex flex-col space-y-6'>
              
              {/* Username Field */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="text" 
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder='Enter username'
                    className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-200 ${
                      errors.username 
                        ? 'border-red-500 bg-red-50' 
                        : formData.username 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-gray-300 hover:border-gray-400 focus:border-blue-500'
                    }`}
                  />
                </div>
                {errors.username && (
                  <div className="flex items-center gap-1 mt-2 text-red-600 text-sm">
                    <AlertCircle size={16} />
                    {errors.username}
                  </div>
                )}
              </div>

              {/* Password Field */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder='Enter password'
                    className={`w-full pl-12 pr-12 py-3 border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-200 ${
                      errors.password 
                        ? 'border-red-500 bg-red-50' 
                        : formData.password 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-gray-300 hover:border-gray-400 focus:border-blue-500'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <div className="flex items-center gap-1 mt-2 text-red-600 text-sm">
                    <AlertCircle size={16} />
                    {errors.password}
                  </div>
                )}
              </div>

              {/* Email Field */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder='Enter email'
                    className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-200 ${
                      errors.email 
                        ? 'border-red-500 bg-red-50' 
                        : formData.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
                          ? 'border-green-500 bg-green-50' 
                          : 'border-gray-300 hover:border-gray-400 focus:border-blue-500'
                    }`}
                  />
                </div>
                {errors.email && (
                  <div className="flex items-center gap-1 mt-2 text-red-600 text-sm">
                    <AlertCircle size={16} />
                    {errors.email}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating User...
                  </>
                ) : (
                  <>
                    <UserPlus size={20} />
                    Add User
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* All Users Section */}
            <div className="all_Users w-1/2 h-full flex items-center justify-center">
              <div className="bg-white rounded-2xl shadow-2xl p-8 h-5/6 w-full mx-8 border border-gray-100">
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-gray-400 to-gray-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <User className="text-white" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">All Users</h3>
                    <p className="text-gray-600 text-lg">User list will be displayed here</p>
                    <div className="mt-8 space-y-3">
                      <div className="bg-gray-100 rounded-lg p-3 text-left">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                            <User className="text-white" size={16} />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">Sample User</p>
                            <p className="text-sm text-gray-600">sample@email.com</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-100 rounded-lg p-3 text-left">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <User className="text-white" size={16} />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">Demo User</p>
                            <p className="text-sm text-gray-600">demo@email.com</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default UserRegister