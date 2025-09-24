import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Navigate } from 'react-router-dom'

const Admin = () => {
  const [isAdmin, setAdmin] = useState(null) // null = unknown, true/false after check
  const[isLogout,setIsLogut]= useState(false)
  const handleLogout = ()=>{
    localStorage.setItem('role','')
    localStorage.setItem('accessToken','')
    setIsLogut(true)
  }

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
        localStorage.setItem("role","user")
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
  <div className='flex w-full h-screen flex-col justify-center items-center'>
      <h1>Admin hun doston</h1>
      <button onClick={handleLogout} className='border p-3'>Log out</button>
  </div>)
}

export default Admin
