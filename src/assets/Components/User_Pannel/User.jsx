import React, { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import NavbarUser from './NavbarUser.jsx'
import { TbDoorExit } from 'react-icons/tb'
import axios from 'axios'

const User = () => {
  const[isLogout,setIsLogut]= useState(false)
  const [isUser,setUser] = useState(false)
  const[chekcingUser,setCheckingUSer] = useState(false)
  const handleLogout = ()=>{
    localStorage.setItem('role','')
    localStorage.setItem('accessToken','')
    setIsLogut(true)
  }

  const verifyUser = async () => {
    setCheckingUSer(true)
    const accessToken = localStorage.getItem("accessToken")
    try {
      const response = await axios.get("https://resolvebackend.vercel.app/api/users/checkRole", {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      })
      console.log(response.data.data)
      
      if(response.data.data[0].role ==="user"){
       setUser(true)
       setCheckingUSer(false)
      }else{
        setIsLogut(true)
        setCheckingUSer(false)
        localStorage.setItem("accessToken","")
        localStorage.setItem("refreshToken","")
        localStorage.setItem("role","")
      }
    } catch (error) {
      setIsLogut(true)
      setCheckingUSer(false)
      localStorage.setItem("accessToken","")
      localStorage.setItem("refreshToken","")
      localStorage.setItem("role","")
    }
  }

  useEffect(()=>{
    verifyUser()
  },[])

  

  if (chekcingUser) {
    return (
        <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 flex items-center justify-center">
            <div className="text-center">
                <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
                    <div className="absolute w-3 h-3 bg-indigo-600 rounded-full animate-pulse"></div>
                </div>
                <h2 className="text-lg font-medium text-gray-700 mb-2">Authenticating User</h2>
                <p className="text-sm text-gray-500">Please wait while we verify your identity...</p>
            </div>
        </div>
    );
}
  

  if(!isLogout){

    return (
      <div className='w-full h-screen bg-[#f9fafb]'>
          <div className='w-full h-25'>
          <NavbarUser />
          </div>
          <Outlet/>
      </div>
    )
  }else{
    return <Navigate to={"/login"}/>
  }
  
}

export default User