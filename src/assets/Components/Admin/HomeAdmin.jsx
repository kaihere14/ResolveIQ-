import React ,{use, useEffect, useState} from 'react'
import { Navigate } from 'react-router-dom'
import { TbDoorExit } from 'react-icons/tb'
import { FaCircle } from "react-icons/fa";
import { Clock, Play, CheckCircle } from 'lucide-react';
import SpotlightCard from '../../../../blocks/card.jsx';
import BlurText from '../../../../blocks/blur.jsx';
import axios from "axios"

const HomeAdmin = () => {
    const[isLogout,setIsLogut]= useState(false)
    const[pending,setPending] = useState(0)
    const[ongoing,setOngoing] = useState(0)
    const[complete,setComplete]= useState(0)
    const[countComplain,setCountComplain] = useState([])
    const [complain1, setComplain1] = useState({
      title: "",
      description: "",
      status: ""
    });
    
    
    const [complain2,setComplain2]= useState("Loading...")
    const [complain3,setComplain3]= useState("Loading...")


    const fetchCountComplain = async()=>{
      const accessToken = localStorage.getItem("accessToken")
      try {
        const response = await axios.get("http://localhost:3000/api/complain/fetch",{
          headers:{
            Authorization: `Bearer ${accessToken}`,
          }
        })
       setCountComplain(response.data.data.reverse())
       
      } catch (error) {
        console.log(error)
      }
    }

    useEffect(()=>{
      fetchCountComplain()
    },[])


    useEffect(() => {
      console.log(countComplain)
      if (countComplain.length > 0) {
        const pendingCount = countComplain.filter(c => c.activeStatus === "pending").length;
        const ongoingCount = countComplain.filter(c => c.activeStatus === "ongoing").length;
        const completedCount = countComplain.filter(c => c.activeStatus === "completed").length;
    
        setPending(pendingCount);
        setOngoing(ongoingCount);
        setComplete(completedCount);
        
      }
    }, [countComplain]);
  
    setTimeout(()=>{
      setingComplain()
    },100)

  const setingComplain = (()=>{

    setComplain1({
      title: countComplain[0].title,
      description: countComplain[0].description,
      status: countComplain[0].activeStatus
    });
    setComplain2({
      title: countComplain[1].title,
      description: countComplain[1].description,
      status: countComplain[1].activeStatus
    });
    setComplain3({
      title: countComplain[2].title,
      description: countComplain[2].description,
      status: countComplain[2].activeStatus
    });
   
  })


    const handleLogout = ()=>{
        localStorage.setItem('role','')
        localStorage.setItem('accessToken','')
        setIsLogut(true)
      }
      if(isLogout === true){
        return <Navigate to="/login" />
      }

  return (
    <div className='w-full mt-10 bg-[#f4f6f8]'>
        <div className=' first w-full flex flex-col lg:flex-row gap-6 '>
            <div className='left px-3 lg:px-0 flex flex-col sm:flex-row gap-6 w-full lg:w-1/2 '>
                      <div className='border border-slate-200 rounded-xl p-8 flex-1 bg-white shadow-sm hover:shadow-md transition-all duration-200 min-h-[140px]'>
                        <div className="flex flex-col space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                            </div>
                            <span className="text-3xl font-bold text-slate-800">{pending}</span>
                          </div>
                          <p className="text-base font-medium text-slate-600">Pending</p>
                        </div>
                      </div>

                      <div className='border border-slate-200 rounded-xl p-8 flex-1 bg-white shadow-sm hover:shadow-md transition-all duration-200 min-h-[140px]'>
                        <div className="flex flex-col space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                              <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                            </div>
                            <span className="text-3xl font-bold text-slate-800">{ongoing}</span>
                          </div>
                          <p className="text-base font-medium text-slate-600">Ongoing</p>
                        </div>
                      </div>

                      <div className='border border-slate-200 rounded-xl p-8 flex-1 bg-white shadow-sm hover:shadow-md transition-all duration-200 min-h-[140px]'>
                        <div className="flex flex-col space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                            </div>
                            <span className="text-3xl font-bold text-slate-800">{complete}</span>
                          </div>
                          <p className="text-base font-medium text-slate-600">Completed</p>
                        </div>
                      </div>
              </div>

                <div className='right px-3 w-full lg:w-1/2 flex  lg:px-0 '>
                  <div className='w-full rounded-2xl bg-white shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-200 min-h-[140px]'>
                    <div className='p-6'>
                      {/* Header Section */}
                      <div className='flex items-center justify-between mb-4'>
                        <div className='space-y-1'>
                          <h1 className='text-xl font-bold text-slate-800'>Create Offer</h1>
                          <p className='text-slate-600 font-medium text-sm'>Email Campaign</p>
                        </div>
                        
                        <div>
                          <button className='bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 shadow-sm hover:shadow-md text-sm'>
                            Customize and Send
                          </button>
                        </div>
                      </div>

                      {/* Quick Stats */}
                      <div className='flex items-center justify-between'>
                        <div className='text-center'>
                          <div className='text-lg font-bold text-slate-800'>68.4%</div>
                          <div className='text-xs text-slate-600'>Open Rate</div>
                        </div>
                        <div className='text-center'>
                          <div className='text-lg font-bold text-slate-800'>12.8%</div>
                          <div className='text-xs text-slate-600'>Click Rate</div>
                        </div>
                        <div className='text-center'>
                          <div className='text-lg font-bold text-slate-800'>2.4k</div>
                          <div className='text-xs text-slate-600'>Subscribers</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
        </div>

        <div className="second w-full mt-10   ">
          <h1 className='text-4xl font-semibold mb-5 font-sans ml-2'>Recent Complaints </h1>
          <div className="box-container flex flex-col md:flex-row justify-evenly gap-10">
          {countComplain.length > 0 ? (
            <>
            <SpotlightCard className="custom-spotlight-card min-h-50 w-full bg-white border-none p-6" spotlightColor="rgba(239, 225, 224,1)">
              <h3 className='text-xl font-bold text-slate-800 mb-2'>{complain1.title}</h3>
              <p className='text-slate-600 text-sm mb-4'>{complain1.description}</p>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  complain1.status === 'pending' ? 'bg-red-100 text-red-700 border border-red-200' :
                  complain1.status === 'ongoing' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                  complain1.status === 'completed' ? 'bg-green-100 text-green-700 border border-green-200' :
                  'bg-gray-100 text-gray-700 border border-gray-200' // Default case
                }`}>{complain1.status}</span>
              </div>
              </SpotlightCard>
              <SpotlightCard className="custom-spotlight-card min-h-50 w-full bg-white border-none p-6" spotlightColor="rgba(0, 229, 255, 0.17)">
              <h3 className='text-xl font-bold text-slate-800 mb-2'>{complain2.title}</h3>
              <p className='text-slate-600 text-sm mb-4'>{complain2.description}</p>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  complain2.status === 'pending' ? 'bg-red-100 text-red-700 border border-red-200' :
                  complain2.status === 'ongoing' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                  complain2.status === 'completed' ? 'bg-green-100 text-green-700 border border-green-200' :
                  'bg-gray-100 text-gray-700 border border-gray-200' // Default case
                }`}>{complain2.status}</span>
              </div>
              </SpotlightCard>
              <SpotlightCard className="custom-spotlight-card min-h-50 w-full bg-white border-none p-6" spotlightColor="rgba(188, 133, 163, 0.3 )">
              <h3 className='text-xl font-bold text-slate-800 mb-2'>{complain3.title}</h3>
              <p className='text-slate-600 text-sm mb-4'>{complain3.description}</p>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  complain3.status === 'pending' ? 'bg-red-100 text-red-700 border border-red-200' :
                  complain3.status === 'ongoing' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                  complain3.status === 'completed' ? 'bg-green-100 text-green-700 border border-green-200' :
                  'bg-gray-100 text-gray-700 border border-gray-200' // Default case
                }`}>{complain3.status}</span>
              </div>
              </SpotlightCard>
            </>
          ) : (
            <div className="w-full flex justify-center py-10 text-slate-500 text-lg">
              <BlurText
              text="No complaints to show!"
              delay={50}
              animateBy="letters"
              direction="top"
              className="text-2xl mb-8"
            />
            </div>
          )}
          </div>
        </div>

        <div className="third w-full mt-10 flex flex-col lg:flex-row gap-4 lg:gap-8 ">
              {/* Left Panel - Complaints List */}
              <div className="left w-full lg:w-[60%] bg-white h-[70vh] rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
                <div className="top">
                  <BlurText
                    text="All Complaints"
                    delay={150}
                    animateBy="words"
                    direction="top"
                    className="flex justify-center w-full leading-none text-2xl font-semibold p-4 bg-gradient-to-br from-slate-50 to-slate-100 border-b border-slate-200"
                  />
                </div>

                <div className="content h-[65vh] overflow-y-auto">
                  <div className="p-4">
                    {countComplain.map((data, index) => (
                      <div
                        key={data.id || index}
                        className="group bg-white hover:bg-slate-50 border border-slate-100 hover:border-slate-200 rounded-xl p-6 mb-4 last:mb-0 transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/50 cursor-pointer transform hover:-translate-y-0.5"
                      >
                        <div className="flex items-center justify-between gap-4">
                          {/* Main Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-semibold text-slate-900 text-lg leading-tight group-hover:text-slate-800 transition-colors">
                                {data.title || "Unknown User"}
                              </h3>
                            </div>
                            
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                              </svg>
                              <span className="truncate font-medium">{data.userDetails.email}</span>
                            </div>
                          </div>

                          {/* Status Badge */}
                          <div className="flex-shrink-0">
                            <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                              data.activeStatus === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-200 shadow-sm shadow-amber-100' :
                              data.activeStatus === 'ongoing' ? 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm shadow-blue-100' :
                              data.activeStatus === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm shadow-emerald-100' :
                              'bg-slate-50 text-slate-700 border-slate-200 shadow-sm shadow-slate-100'
                            }`}>
                              <span className={`w-2 h-2 rounded-full mr-2 ${
                                data.activeStatus === 'pending' ? 'bg-amber-400' :
                                data.activeStatus === 'ongoing' ? 'bg-blue-400' :
                                data.activeStatus === 'completed' ? 'bg-emerald-400' :
                                'bg-slate-400'
                              }`}></span>
                              {data.activeStatus}
                            </span>
                          </div>
                        </div>

                        {/* Subtle bottom accent line that appears on hover */}
                        <div className={`mt-4 h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500 ${
                          data.activeStatus === 'pending' ? 'bg-gradient-to-r from-amber-400 to-amber-500' :
                          data.activeStatus === 'ongoing' ? 'bg-gradient-to-r from-blue-400 to-blue-500' :
                          data.activeStatus === 'completed' ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' :
                          'bg-gradient-to-r from-slate-400 to-slate-500'
                        }`}></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Panel - Placeholder for additional content */}
              <div className="right w-full lg:w-[40%] bg-white h-[70vh] rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-700 mb-2">Analytics Panel</h3>
                  <p className="text-sm text-slate-500">Additional content will go here</p>
                </div>
              </div>
        </div>

        <div className="h-10"></div>
    </div>
  )
}

export default HomeAdmin