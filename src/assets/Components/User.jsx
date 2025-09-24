import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

const User = () => {
  const[isLogout,setIsLogut]= useState(false)
  const handleLogout = ()=>{
    localStorage.setItem('role','')
    localStorage.setItem('accessToken','')
    setIsLogut(true)
  }
  if(!isLogout){
    return (
      <div className='flex w-full h-screen flex-col justify-center items-center'>
          <h1>User hun doston</h1>
          <button onClick={handleLogout} className='border bg-red p-3'>Log out</button>
      </div>)
  }else{
    return <Navigate to={"/login"}/>
  }
  

}

export default User