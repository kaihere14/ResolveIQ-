import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import Navbar from './Admin/Navbar'
import { TbDoorExit } from 'react-icons/tb'

const User = () => {
  const[isLogout,setIsLogut]= useState(false)
  const handleLogout = ()=>{
    localStorage.setItem('role','')
    localStorage.setItem('accessToken','')
    setIsLogut(true)
  }



  if(!isLogout){

    return (
      <>
      <div className="bg-[#F4F6F8] w-full min-h-screen">
        <div className="min-w-90 h-screen mx-5">
          <Navbar />
    
          <div className="mt-60 h-full flex flex-col items-center ">
            <h1 className="text-2xl font-semibold text-gray-800">User hun doston</h1>
            <button 
              onClick={handleLogout} 
              className="mt-4 border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-100 transition flex items-center gap-3"
            >
              Log out 
              <TbDoorExit />  
            </button>
          </div>
        </div>
      </div>
    </>
    )
  }else{
    return <Navigate to={"/login"}/>
  }
  
}

export default User