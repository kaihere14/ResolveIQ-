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
      try {
        await axios.get("http://localhost:3000/api/users/admin", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        localStorage.setItem('role','admin')
        setAdmin(true)
      } catch (error) {
        try {
          const refreshToken2 = localStorage.getItem("refreshToken")
          const data = {
            refreshToken2
          }
          const response = await axios.post("http://localhost:3000/api/users/refresh",data)
         
          localStorage.setItem('accessToken',response.data.data.accessToken)
          checkAdmin()
        } catch (error) {
       
          toast.error(error.response.data.message)
          localStorage.setItem("role","")
          setAdmin(false)
        }
      }
    }

    checkAdmin()
  }, [location.pathname])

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
    <div className="bg-[#F4F6F8] w-full">
      <div className="min-w-90 h-screen mx-5">
        <Navbar />
        <Outlet/>
      </div>
    </div>
    <ToastContainer />
  </>
  )
}

export default Admin
