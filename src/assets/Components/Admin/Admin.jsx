import React, { useEffect, useState  } from 'react'
import { Outlet, Link ,useLocation } from "react-router-dom";
import axios from 'axios'
import { Navigate } from 'react-router-dom'
import Navbar from './Navbar'
import { TbDoorExit } from "react-icons/tb";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const Admin = () => {
 


  const location = useLocation();
  const [isAdmin, setAdmin] = useState(null) // null = unknown, true/false after check
  const[isLogout,setIsLogut]= useState(false)

  useEffect(() => {
    const checkAdmin = async () => {
      const accessToken = localStorage.getItem("accessToken")
      
      if (!accessToken) {
        localStorage.setItem("role", "")
        setAdmin(false)
        return
      }
  
      try {
        await axios.get("https://resolvebackend.vercel.app/api/users/admin", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        localStorage.setItem('role', 'admin')
        setAdmin(true)
      } catch (error) {
        // If the first request fails, try to refresh the token
        const refreshToken2 = localStorage.getItem("refreshToken")
        
        if (!refreshToken2) {
          localStorage.setItem("role", "")
          setAdmin(false)
          return
        }
  
        try {
          const data = { refreshToken2 }
          const response = await axios.post("https://resolvebackend.vercel.app/api/users/refresh", data)
          
          // Update the access token
          localStorage.setItem('accessToken', response.data.data.accessToken)
          
          // Try the admin check ONE MORE TIME with the new token
          try {
            await axios.get("https://resolvebackend.vercel.app/api/users/admin", {
              headers: {
                Authorization: `Bearer ${response.data.data.accessToken}`,
              },
            })
            localStorage.setItem('role', 'admin')
            setAdmin(true)
          } catch (finalError) {
            // If still fails after refresh, user is not admin
            localStorage.setItem("role", "") // or whatever default role
            setAdmin(false)
          }
        } catch (refreshError) {
          // Refresh token is invalid or expired
          toast.error(refreshError.response?.data?.message || "Session expired. Please login again.")
          localStorage.setItem("role", "")
          localStorage.removeItem("accessToken")
          localStorage.removeItem("refreshToken")
          setAdmin(false)
          // Optionally redirect to login page
          // navigate('/login')
        }
      }
    }
  
    checkAdmin()
  }, [location.pathname])

  // still checking
  if (isAdmin === null) {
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
          Authenticating Admin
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
    )
  }

  // not admin → redirect
  if (isAdmin === false) {
    return <Navigate to="/login" />
  }
  if(isLogout === true){
    return <Navigate to="/login" />
  }

  // admin
  return (
    <>
    <div className="bg-[#F4F6F8] w-full">
      <div className="min-w-90 h-screen mx-5">  
        <Navbar/>
        <Outlet/>
      </div>
    </div>
    <ToastContainer />
  </>
  )
}

export default Admin
