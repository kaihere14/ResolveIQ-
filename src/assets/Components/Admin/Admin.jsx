import React, { useEffect, useState } from 'react'
import { Outlet, Link } from "react-router-dom";
import axios from 'axios'
import { Navigate } from 'react-router-dom'
import Navbar from './Navbar'
import { TbDoorExit } from "react-icons/tb";



const Admin = () => {
 



  const [isAdmin, setAdmin] = useState(null) // null = unknown, true/false after check
  const[isLogout,setIsLogut]= useState(false)


  useEffect(() => {
    const checkAdmin = async () => {
      const accessToken = localStorage.getItem("accessToken")
      try {
        await axios.get("http://localhost:3000/api/users/admin", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        localStorage.setItem('role','admin')
        setAdmin(true)
      } catch (error) {
        localStorage.setItem("role","")
        setAdmin(false)
      }
    }

    checkAdmin()
  }, [])

  // still checking
  if (isAdmin === null) {
    return <div>Checking admin...</div>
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
    <div className="bg-[#F4F6F8] w-full min-h-screen">
      <div className="min-w-90 h-screen mx-5">
        <Navbar />
        <Outlet/>
      </div>
    </div>
  </>
  )
}

export default Admin
