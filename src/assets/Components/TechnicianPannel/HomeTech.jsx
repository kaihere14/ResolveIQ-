import axios from 'axios'
import React, { useEffect, useState } from 'react'

const HomeTech = () => {
    const[complains,setComplains] = useState([])
    const[technician,setTechnician] = useState(null)
    const [ongoing,setOnGoing] = useState(0)
    const [completed,setCompleted] = useState(0)

    const fetchComplains = async()=>{
        const accessToken = localStorage.getItem("accessToken")
        try {
            const response = await axios.get("https://resolvebackend.vercel.app/api/technician/complainData",{
                headers:{
                    Authorization : `Bearer ${accessToken}`
                }
            })
        setComplains(response.data.data)
        } catch (error) {
            console.log(error)
            
        }
    }
    const fetchTechnician = async()=>{
        const accessToken = localStorage.getItem("accessToken")
        try {
            const response = await axios.get("https://resolvebackend.vercel.app/api/technician/technicianData",{
                headers :{
                    Authorization : `Bearer ${accessToken}`
                }
            })
           setTechnician(response.data.data)
        } catch (error) {
            console.log(error)
        }
    }
    const countComplains = async()=>{
        let ongoing = 0
        let completed = 0
        {complains.map((data,index)=>{
            if(data.activeStatus === "ongoing"){
                ongoing++
            }else{
                completed++
            }
        })}
        setOnGoing(ongoing)
        setCompleted(completed)
    }
    
    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        })
    }

    useEffect(()=>{
        fetchComplains()
        fetchTechnician()
    },[])
    
    useEffect(()=>{
        countComplains()
    },[complains])
    
    useEffect(()=>{
        countComplains()
    },[complains])

    return (
        <div className='w-full h-screen bg-zinc-100'>
          <div className="first flex w-full px-10 py-6">
              <div className="status w-1/2 flex gap-10">
                  <div className="ongoing w-1/2 bg-white rounded-2xl drop-shadow-2xl p-6 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                              <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                            </div>
                            <p className="text-gray-600 font-semibold">Ongoing</p>
                          </div>
                          <p className='text-3xl font-bold text-blue-600'>{ongoing}</p>
                        </div>
                        <div className="text-sm text-gray-500">
                          Active complaints in progress
                        </div>
                  </div>
                  <div className="completed w-1/2 bg-white rounded-2xl drop-shadow-2xl p-6 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                            </div>
                            <p className="text-gray-600 font-semibold">Completed</p>
                          </div>
                          <p className='text-3xl font-bold text-green-600'>{completed}</p>
                        </div>
                        <div className="text-sm text-gray-500">
                          Successfully resolved complaints
                        </div>
                  </div>
              </div>
              
              <div className="profile w-1/2 bg-white rounded-2xl drop-shadow-2xl ml-10 p-5">
                {technician ? (
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                        {technician.username?.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <h2 className="text-lg font-bold text-gray-800 capitalize">{technician.username}</h2>
                        <p className="text-sm text-gray-500">{technician.email}</p>
                      </div>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full capitalize">
                        {technician.role}
                      </span>
                    </div>
                    <div className="flex gap-4 pt-2 border-t border-gray-100">
                      <div className="flex-1">
                        <p className="text-xs text-gray-400">Joined</p>
                        <p className="text-sm font-medium text-gray-700">{formatDate(technician.createdAt)}</p>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-400">Last Active</p>
                        <p className="text-sm font-medium text-gray-700">{formatDate(technician.updatedAt)}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4 animate-pulse">
                    <div className="w-14 h-14 bg-gray-200 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 w-32 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                )}
              </div>
          </div>
        </div>
    )
}

export default HomeTech