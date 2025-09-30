import React, { useState, useEffect } from 'react'
import Navbar2 from "./Navbar.tech.jsx"
import axios from "axios"
import { Navigate, Outlet } from 'react-router-dom'

const TechPannel = () => {
  const [isTech, setIsTech] = useState(true)
  const[checkingTech,setCheckTech]= useState(false)


  
  const verifyTech = async () => {
    const accessToken = localStorage.getItem("accessToken")
    setCheckTech(true)
    try {
      const response = await axios.get("https://resolvebackend.vercel.app/api/users/checkRole", {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      })
      
      if(response.data.data[0].role ==="technician"||response.data.data[0].role ==="admin"){
        setCheckTech(false)
        setIsTech(true)
      }else{
        setCheckTech(false)
        setIsTech(false)
        localStorage.setItem("accessToken","")
        localStorage.setItem("refreshToken","")
        localStorage.setItem("role","")
      }
    } catch (error) {
      setIsTech(false)
      setCheckTech(false)
      localStorage.setItem("accessToken","")
      localStorage.setItem("refreshToken","")
      localStorage.setItem("role","")
    }
  }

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
