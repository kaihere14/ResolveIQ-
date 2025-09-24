import React ,{useState} from 'react'
import { Navigate } from 'react-router-dom'
import { TbDoorExit } from 'react-icons/tb'


const HomeAdmin = () => {
    const[isLogout,setIsLogut]= useState(false)
    const handleLogout = ()=>{
        localStorage.setItem('role','')
        localStorage.setItem('accessToken','')
        setIsLogut(true)
      }
      if(isLogout === true){
        return <Navigate to="/login" />
      }

  return (
    <div className="mt-60 h-full flex flex-col items-center ">
    <h1 className="text-2xl font-semibold text-gray-800">Admin hun doston</h1>
    <button 
      onClick={handleLogout} 
      className="mt-4 border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-100 transition flex items-center gap-3"
    >
      Log out 
      <TbDoorExit />  
    </button>
  </div>
  )
}

export default HomeAdmin