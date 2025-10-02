import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Mail, Briefcase, Eye, EyeOff, Lock, Shield, CheckCircle, AlertCircle, Calendar } from 'lucide-react';

const ProfileAdmin = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [password, setPassword] = useState("");
    const [prevPassword, setPrevPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [passwordChangeLoading, setPasswordChangeLoading] = useState(false);
    const [passwordChangeSuccess, setPasswordChangeSuccess] = useState(false);
    const [passwordChangeError, setPasswordChangeError] = useState("");
    const [passwordStrength, setPasswordStrength] = useState({ score: 0, feedback: "" });

    const adminData = async () => {
        const accessToken = localStorage.getItem("accessToken");
        try {
            const response = await axios.get("https://resolvebackend.vercel.app/api/users/adminProfile", {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });
            setProfile(response.data.data);
        } catch (error) {
            console.log(error);
            setError("Failed to load profile data");
        } finally {
            setLoading(false);
        }
    };

    const changePass = async (oldPass, newPass) => {
        const accessToken = localStorage.getItem("accessToken");
        const data = {
            oldPass,
            newPass
        };
        try {
            const response = await axios.post('https://resolvebackend.vercel.app/api/users/changePass', data, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });
            return response;
        } catch (error) {
            throw error;
        }
    };

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const accessToken = localStorage.getItem("accessToken");
                if (!accessToken) {
                    setError("No access token found");
                    setLoading(false);
                    return;
                }
                await adminData();
            } catch (error) {
                setError("Failed to load profile data");
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    // Password strength checker
    const checkPasswordStrength = (password) => {
        let score = 0;
        let feedback = "";

        if (password.length >= 8) score += 1;
        if (/[a-z]/.test(password)) score += 1;
        if (/[A-Z]/.test(password)) score += 1;
        if (/\d/.test(password)) score += 1;
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 1;

        switch (score) {
            case 0:
            case 1:
                feedback = "Very weak";
                break;
            case 2:
                feedback = "Weak";
                break;
            case 3:
                feedback = "Fair";
                break;
            case 4:
                feedback = "Good";
                break;
            case 5:
                feedback = "Strong";
                break;
            default:
                feedback = "Very weak";
        }

        return { score, feedback };
    };

    // Update password strength when password changes
    useEffect(() => {
        if (password) {
            setPasswordStrength(checkPasswordStrength(password));
        } else {
            setPasswordStrength({ score: 0, feedback: "" });
        }
    }, [password]);

    // Format date helper
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    };

    const handlePassChange = async () => {
        // Reset states
        setPasswordChangeError("");
        setPasswordChangeSuccess(false);

        // Validation
        if (!prevPassword.trim()) {
            setPasswordChangeError("Current password is required");
            return;
        }

        if (!password.trim()) {
            setPasswordChangeError("New password is required");
            return;
        }

        if (password.length < 8) {
            setPasswordChangeError("New password must be at least 8 characters long");
            return;
        }

        if (password !== confirmPassword) {
            setPasswordChangeError("New passwords do not match");
            return;
        }

        if (passwordStrength.score < 3) {
            setPasswordChangeError("Password is too weak. Please choose a stronger password");
            return;
        }

        setPasswordChangeLoading(true);

        try {
            await changePass(prevPassword, password);

            setPasswordChangeSuccess(true);
            setPassword("");
            setPrevPassword("");
            setConfirmPassword("");
            
            // Auto-hide success message after 5 seconds
            setTimeout(() => {
                setPasswordChangeSuccess(false);
            }, 5000);

        } catch (error) {
            const errorMessage = error?.response?.data?.message || "Failed to update password. Please try again.";
            setPasswordChangeError(errorMessage);
        } finally {
            setPasswordChangeLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="relative inline-flex items-center justify-center mb-6">
                        <div className="w-16 h-16 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
                        <div className="absolute w-3 h-3 bg-indigo-600 rounded-full animate-pulse"></div>
                    </div>
                    <h2 className="text-lg font-medium text-gray-700 mb-2">Loading Profile</h2>
                    <p className="text-sm text-gray-500">Please wait while we fetch your information...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 via-red-50 to-pink-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-xl shadow-lg border border-red-200 p-8 max-w-md w-full text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                        <AlertCircle className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Unable to Load Profile</h3>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <button 
                        onClick={() => window.location.reload()} 
                        className="px-6 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500">No profile data available</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile Settings</h1>
                    <p className="text-gray-600">Manage your account information and security settings</p>
                </div>

                {/* Single Profile Card with All Information */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        {/* Header with gradient */}
                        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 h-32 relative">
                            <div className="absolute inset-0 bg-black opacity-10"></div>
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <div className="flex items-end justify-between">
                                    <div className="w-24 h-24 bg-white rounded-full border-4 border-white flex items-center justify-center shadow-lg">
                                        <User className="w-12 h-12 text-indigo-600" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Profile Content */}
                        <div className="px-6 pt-6 pb-6">
                            {/* Name and Role */}
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 capitalize mb-2">{profile.username}</h2>
                                <div className="flex items-center gap-2">
                                    <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800 capitalize">
                                        <Briefcase className="w-4 h-4 mr-2" />
                                        {profile.role || 'Admin'}
                                    </span>
                                </div>
                            </div>

                            {/* Contact Information */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-xl">
                                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-6 h-6 text-indigo-600" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Email Address</p>
                                        <p className="text-gray-900 font-medium truncate">{profile.email}</p>
                                    </div>
                                </div>

                                {profile.createdAt && (
                                    <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-xl">
                                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <Calendar className="w-6 h-6 text-green-600" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Member Since</p>
                                            <p className="text-gray-900 font-medium">{formatDate(profile.createdAt)}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Password Change Section */}
                            <div className="border-t border-gray-200 pt-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                                        <Shield className="w-5 h-5 text-red-600" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900">Change Password</h3>
                                </div>

                                {/* Success Message */}
                                {passwordChangeSuccess && (
                                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle className="w-5 h-5 text-green-600" />
                                            <p className="text-sm text-green-800 font-medium">Password updated successfully!</p>
                                        </div>
                                    </div>
                                )}

                                {/* Error Message */}
                                {passwordChangeError && (
                                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <AlertCircle className="w-5 h-5 text-red-600" />
                                            <p className="text-sm text-red-800">{passwordChangeError}</p>
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    {/* Password Form */}
                                    <div className="space-y-6">
                                        {/* Current Password */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                                                Current Password
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type={showCurrentPassword ? "text" : "password"}
                                                    placeholder="Enter current password"
                                                    value={prevPassword}
                                                    onChange={(e) => setPrevPassword(e.target.value)}
                                                    className="w-full px-4 py-4 pr-12 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                                >
                                                    {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                                </button>
                                            </div>
                                        </div>

                                        {/* New Password */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                                                New Password
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type={showNewPassword ? "text" : "password"}
                                                    placeholder="Enter new password"
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    className="w-full px-4 py-4 pr-12 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                                >
                                                    {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                                </button>
                                            </div>
                                            
                                            {/* Password Strength Indicator */}
                                            {password && (
                                                <div className="mt-3">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-xs font-medium text-gray-500">Password Strength</span>
                                                        <span className={`text-xs font-semibold ${
                                                            passwordStrength.score <= 2 ? 'text-red-600' :
                                                            passwordStrength.score === 3 ? 'text-yellow-600' :
                                                            passwordStrength.score === 4 ? 'text-blue-600' : 'text-green-600'
                                                        }`}>
                                                            {passwordStrength.feedback}
                                                        </span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                                        <div 
                                                            className={`h-2 rounded-full transition-all duration-300 ${
                                                                passwordStrength.score <= 2 ? 'bg-red-500' :
                                                                passwordStrength.score === 3 ? 'bg-yellow-500' :
                                                                passwordStrength.score === 4 ? 'bg-blue-500' : 'bg-green-500'
                                                            }`}
                                                            style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Confirm Password */}
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                                                Confirm New Password
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type={showConfirmPassword ? "text" : "password"}
                                                    placeholder="Confirm new password"
                                                    value={confirmPassword}
                                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                                    className="w-full px-4 py-4 pr-12 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                                >
                                                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                                </button>
                                            </div>
                                            
                                            {/* Password Match Indicator */}
                                            {confirmPassword && (
                                                <div className="mt-2">
                                                    {password === confirmPassword ? (
                                                        <p className="text-xs text-green-600 flex items-center gap-2 font-medium">
                                                            <CheckCircle className="w-4 h-4" />
                                                            Passwords match
                                                        </p>
                                                    ) : (
                                                        <p className="text-xs text-red-600 flex items-center gap-2 font-medium">
                                                            <AlertCircle className="w-4 h-4" />
                                                            Passwords do not match
                                                        </p>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {/* Update Button */}
                                        <button
                                            onClick={handlePassChange}
                                            disabled={passwordChangeLoading || !prevPassword || !password || !confirmPassword || password !== confirmPassword}
                                            className="w-full px-6 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all text-sm font-semibold flex items-center justify-center gap-3"
                                        >
                                            {passwordChangeLoading ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                    Updating Password...
                                                </>
                                            ) : (
                                                <>
                                                    <Lock className="w-5 h-5" />
                                                    Update Password
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {/* Password Requirements */}
                                    <div className="bg-gray-50 rounded-xl p-6 h-fit">
                                        <p className="text-sm font-semibold text-gray-700 mb-4">Password Requirements:</p>
                                        <ul className="text-sm text-gray-600 space-y-3">
                                            <li className="flex items-center gap-3">
                                                <div className={`w-2 h-2 rounded-full ${password.length >= 8 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                <span className={password.length >= 8 ? 'text-green-700 font-medium' : ''}>At least 8 characters</span>
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <div className={`w-2 h-2 rounded-full ${/[A-Z]/.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                <span className={/[A-Z]/.test(password) ? 'text-green-700 font-medium' : ''}>One uppercase letter</span>
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <div className={`w-2 h-2 rounded-full ${/[a-z]/.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                <span className={/[a-z]/.test(password) ? 'text-green-700 font-medium' : ''}>One lowercase letter</span>
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <div className={`w-2 h-2 rounded-full ${/\d/.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                <span className={/\d/.test(password) ? 'text-green-700 font-medium' : ''}>One number</span>
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <div className={`w-2 h-2 rounded-full ${/[!@#$%^&*(),.?":{}|<>]/.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                <span className={/[!@#$%^&*(),.?":{}|<>]/.test(password) ? 'text-green-700 font-medium' : ''}>One special character</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileAdmin;