import React, { useState, useEffect } from 'react'
import Navbar2 from "./Navbar.tech.jsx"
import axios from "axios"
import { Navigate, Outlet } from 'react-router-dom'

const TechPannel = () => {
  const [isTech, setIsTech] = useState(true)
  const[checkingTech,setCheckTech]= useState(false)


  
  const verifyTech = async () => {
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");
    
    setCheckTech(true);
  
    const clearAuth = () => {
      localStorage.setItem("accessToken", "");
      localStorage.setItem("refreshToken", "");
      localStorage.setItem("role", "");
      setIsTech(false);
    };
  
    const checkRole = async (token) => {
      const response = await axios.get(
        "https://resolvebackend.vercel.app/api/users/checkRole",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const role = response.data.data[0].role;
      return role === "technician" || role === "admin";
    };
  
    try {
      // Try with current access token
      const isValid = await checkRole(accessToken);
      setIsTech(isValid);
      
      if (!isValid) {
        clearAuth();
      }
    } catch (error) {
      // Access token failed, try refresh token
      if (!refreshToken) {
        clearAuth();
        return;
      }
  
      try {
        const response = await axios.post(
          "https://resolvebackend.vercel.app/api/users/refresh",
          { refreshToken2: refreshToken }
        );
        
        const newAccessToken = response.data.data.accessToken;
        localStorage.setItem("accessToken", newAccessToken);
  
        // Retry with new token
        try {
          const isValid = await checkRole(newAccessToken);
          
          if (isValid) {
            localStorage.setItem("role", "technician");
            setIsTech(true);
          } else {
            clearAuth();
          }
        } catch {
          clearAuth();
        }
      } catch (refreshError) {
        // Refresh token failed
        toast.error(
          refreshError.response?.data?.message || 
          "Session expired. Please login again."
        );
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.setItem("role", "");
        setIsTech(false);
      }
    } finally {
      setCheckTech(false);
    }
  };

  useEffect(() => {
    verifyTech()
  }, [])

  if(!isTech){
    return <Navigate to="/login"/>
  }

  if(checkingTech){
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="text-center">
          {/* Loading Spinner */}
          <div className="relative inline-flex items-center justify-center mb-8">
            {/* Outer rotating ring */}
            <div className="w-16 h-16 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>
            
            {/* Inner pulsing dot */}
            <div className="absolute w-3 h-3 bg-black rounded-full animate-pulse"></div>
          </div>
          
          {/* Authentication Text */}
          <h2 className="text-xl font-light tracking-wide text-gray-800 mb-2">
            Authenticating Technician
          </h2>
          
          {/* Subtle loading dots */}
          <div className="flex items-center justify-center space-x-1">
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
          </div>
          
          {/* Optional: Security badge */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <p className="text-xs text-gray-400 font-light tracking-wider uppercase">
              Secure Access Portal
            </p>
          </div>
        </div>
      </div>
    );
  }else{
    return(
      <div className='w-full bg-[#f9fafb]'>
          <div className='w-full h-25'>
          <Navbar2 />
          </div>
          <Outlet/>
      </div>
    )
  }
}

export default TechPannel
