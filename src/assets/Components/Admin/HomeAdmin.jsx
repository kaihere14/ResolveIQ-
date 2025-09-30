import React ,{use, useEffect, useState} from 'react'
import {  Navigate,useNavigate } from 'react-router-dom'
import { TbDoorExit } from 'react-icons/tb'
import { FaCircle } from "react-icons/fa";
import { Clock, Play, CheckCircle } from 'lucide-react';
import SpotlightCard from '../../../../blocks/card.jsx';
import BlurText from '../../../../blocks/blur.jsx';
import axios from "axios"
import { useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const HomeAdmin = () => {
    const [profile,setProfile] = useState(null)
    const[isLogout,setIsLogut]= useState(false)
    const[pending,setPending] = useState(0)
    const[ongoing,setOngoing] = useState(0)
    const[complete,setComplete]= useState(0)
    const[countComplain,setCountComplain] = useState([])
    const [complain1, setComplain1] = useState("Loading...");
    const [complain2,setComplain2]= useState("Loading...")
    const [complain3,setComplain3]= useState("Loading...")
      const [userData,setUserData] = useState([])
      const [technicians, setTechnicians] = useState([]);
      const [selectedTechnician, setSelectedTechnician] = useState('');
      console.log(userData)
    const navigate = useNavigate()

    const [isLoadingComplaints, setIsLoadingComplaints] = useState(true);
    const [isLoadingFocusedComplain, setIsLoadingFocusedComplain] = useState(false);

    const [focusComplain,setFocusComplain]= useState(null)
    const complainDetailsRef = useRef(null)
    

    const fetchUsers = async ()=>{
      const accessToken = localStorage.getItem("accessToken")
      try {
        const response = await axios.get("https://resolvebackend.vercel.app/api/users/fetchUser",{
          headers:{
            Authorization: `Bearer ${accessToken}`,
          }
        })
        setUserData(response.data.data.slice().reverse());
        const filteredTechnicians = response.data.data.filter(user => user.role === 'technician');
        setTechnicians(filteredTechnicians);
      } catch (error) {
        setUserData([{username:`failed to fetch data : ${error}` }])
        setTechnicians([]);
      }
    }
  

    const adminProfile =async()=>{
      const accessToken = localStorage.getItem("accessToken")
      try {
        const response = await axios.get("https://resolvebackend.vercel.app/api/users/adminProfile",{
          headers:{
            Authorization : `Bearer ${accessToken}`
          }
        })
        setProfile(response.data.data)
      } catch (error) {
        console.log(error)
      }
    }

    useEffect(()=>{
      console.log(profile)
    },[[profile]])

    const fetchCountComplain = async()=>{
      
      try {
        setIsLoadingComplaints(true);
        const accessToken = localStorage.getItem("accessToken")
        const response = await axios.get("https://resolvebackend.vercel.app/api/complain/fetch",{
          headers:{
            Authorization: `Bearer ${accessToken}`,
          }
        })
       setCountComplain(response.data.data.reverse())
       setIsLoadingComplaints(false);
      } catch (error) {
        toast.error(error.response.data.message)
        setIsLoadingComplaints(false);
      }
    }


    const changeStatus = async(status,id)=>{
      const accessToken = localStorage.getItem("accessToken")
     const  data = {
        status,
        id
      }
      try {
        const response = await axios.post("https://resolvebackend.vercel.app/api/complain/changeStatus",data,{
          headers:{
            Authorization: `Bearer ${accessToken}`,
          }
        })
        // toast.success(response.data.message)
        fetchCountComplain()
        fetchOne(id)
      } catch (error) {
        // toast.error(error.response.data.message)
      }
    }

    const fetchOne = async(id)=>{
      const accessToken = localStorage.getItem("accessToken")
      const data = {
        id
      }
      try {
        setIsLoadingFocusedComplain(true);
        const response =await axios.post("https://resolvebackend.vercel.app/api/complain/getOne",data,{
          headers:{
            Authorization: `Bearer ${accessToken}`,
          }
        })
        setFocusComplain({
          title:response.data.data[0].title,
          complainId : response.data.data[0]._id,
          description : response.data.data[0].description,
          activeStatus : response.data.data[0].activeStatus,
          username : response.data.data[0].userDetails.username,
          email : response.data.data[0].userDetails.email,
          userRole : response.data.data[0].userDetails.role,
          technician : response.data.data[0].technician

        })
        setIsLoadingFocusedComplain(false);
      } catch (error) {
        toast.error(error.response.data.message)
        setIsLoadingFocusedComplain(false);
      }
    }

    const assignTechnician = async (technicianId, complainId) => {
      
      const accessToken = localStorage.getItem("accessToken");
      if (!accessToken) {
        toast.error("Authentication token not found.");
        return;
      }
      const data = {
        technicianId,
        complainId
      }
      try {
        const response = await axios.post("https://resolvebackend.vercel.app/api/complain/addtech",data,{
          headers:{
            Authorization: `Bearer ${accessToken}`,
          }
         
        })
        toast.success(response.data.message);
        // After successful assignment, refetch the complaint details to update the UI
        fetchOne(complainId);
        // Call changeStatus to set status to 'ongoing'
        changeStatus("ongoing", complainId);
      } catch (error) {
        console.error("Error assigning technician:", error);
        toast.error(error.response.data.message || "Failed to assign technician.");
      }
    };

    useEffect(()=>{
      fetchCountComplain()
      adminProfile()
    },[])

    useEffect(() => {
      fetchUsers()
      if (complainDetailsRef.current) {
        complainDetailsRef.current.scrollTop = 0;
      }
      if (focusComplain && focusComplain.technician) {
        setSelectedTechnician(focusComplain.technician);
      } else if (focusComplain === null) {
        setSelectedTechnician(''); // Clear selected technician if no complaint is focused
      }
    }, [focusComplain]);


    useEffect(() => {
      if (countComplain.length > 0) {
        const pendingCount = countComplain.filter(c => c.activeStatus === "pending").length;
        const ongoingCount = countComplain.filter(c => c.activeStatus === "ongoing").length;
        const completedCount = countComplain.filter(c => c.activeStatus === "completed").length;
    
        setPending(pendingCount);
        setOngoing(ongoingCount);
        setComplete(completedCount);
        
        if (countComplain.length > 0) {
          setComplain1({
            title: countComplain[0]?.title,
            description: countComplain[0]?.description,
            status: countComplain[0]?.activeStatus
          });
        }
        if (countComplain.length > 1) {
          setComplain2({
            title: countComplain[1]?.title,
            description: countComplain[1]?.description,
            status: countComplain[1]?.activeStatus
          });
        }
        if (countComplain.length > 2) {
          setComplain3({
            title: countComplain[2]?.title,
            description: countComplain[2]?.description,
            status: countComplain[2]?.activeStatus
          });
        }
      }
    }, [countComplain]);

    const offerMove = ()=>{
      
       navigate("/admin/offer")
    }

    const handleLogout = ()=>{
        localStorage.setItem('role','')
        localStorage.setItem('accessToken','')
        setIsLogut(true)
      }
      if(isLogout === true){
        return <Navigate to="/login" />
      }

  return (
    <>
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

              <div className='right px-3 w-full lg:w-1/2 flex lg:px-0'>
                  <div className='w-full rounded-2xl bg-white shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-200 overflow-hidden relative'>
                    <div className='p-4 sm:p-6 relative z-10'>
                      {profile ? (
                        <>
                          {/* Top Row - Avatar, Name and Role */}
                          <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4'>
                            <div className='flex items-center gap-3 sm:gap-4'>
                              <div className='w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0'>
                                <span className='text-white text-lg sm:text-xl font-bold'>
                                  {profile.username?.charAt(0).toUpperCase() || 'A'}
                                </span>
                              </div>
                              <div className='min-w-0 flex-1'>
                                <h1 className='text-lg sm:text-xl font-bold text-slate-800 mb-1 truncate'>
                                  {profile.username || 'Admin'}
                                </h1>
                                <p className='text-xs sm:text-sm text-slate-600 truncate'>
                                  {profile.email || 'N/A'}
                                </p>
                              </div>
                            </div>

                            {/* Role Badge */}
                            <span className='inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold bg-blue-100 text-blue-800 border border-blue-200 self-start sm:self-auto'>
                              {profile.role || 'admin'}
                            </span>
                          </div>

                          {/* Bottom Row - Date Details */}
                          <div className='flex gap-4 sm:gap-8 pl-0 sm:pl-1'>
                            <div className='flex-1'>
                              <p className='text-xs text-slate-500 mb-1'>Joined</p>
                              <p className='text-xs sm:text-sm font-semibold text-slate-800'>
                                {profile.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                              </p>
                            </div>
                            <div className='flex-1'>
                              <p className='text-xs text-slate-500 mb-1'>Last Active</p>
                              <p className='text-xs sm:text-sm font-semibold text-slate-800'>
                                {profile.updatedAt ? new Date(profile.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                              </p>
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="flex items-center justify-center py-8">
                          <div className="text-center">
                            <div className="w-10 h-10 mx-auto mb-2 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center">
                              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                              </svg>
                            </div>
                            <p className="text-slate-500 text-sm">Loading profile...</p>
                          </div>
                        </div>
                      )}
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
                  <div className="pt-6 pl-8">
                    <div className="flex items-center gap-3">
                      <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
                      <BlurText
                        text="All Complaints"
                        delay={150}
                        animateBy="words"
                        direction="top"
                        className="leading-none text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent"
                      />
                    </div>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                  </div>
                </div>

                <div className="content h-[65vh] overflow-y-auto">
                  <div className="p-4 h-full">
                    {isLoadingComplaints ? (
                      <div className="flex flex-col items-center justify-center h-full text-center">
                        <div className="w-8 h-8 border-4 border-slate-300 border-t-slate-600 rounded-full animate-spin"></div>
                        <span className="mt-2 text-slate-500">Loading complaints...</span>
                      </div>
                    ) : countComplain.length > 0 ? (
                      countComplain.map((data, index) => (
                        <div
                        onClick={()=>fetchOne(data._id)}
                          key={data._id}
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
                              
                              <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                </svg>
                                <span className="truncate font-medium">{data.userDetails.email}</span>
                              </div>
                              {data.technician && (
                                <div className="flex items-center gap-2 text-sm text-slate-700 mt-2">
                                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                                    <svg className="w-3 h-3 flex-shrink-0 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    Assigned to: {data.technician}
                                  </span>
                                </div>
                              )}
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
                            data.activeStatus === 'completed' ? 'bg-emerald-400 to-emerald-500' :
                            'bg-slate-400 to-slate-500'
                          }`}></div>
                        </div>
                      ))
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <p className="text-slate-500">No complaints found</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Panel - Placeholder for additional content */}
              <div className="right w-full lg:w-[40%] bg-gradient-to-br from-white to-slate-50 h-[70vh] rounded-3xl shadow-2xl border border-slate-200/60 backdrop-blur-sm relative overflow-hidden">
  {/* Subtle background pattern */}
  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-purple-50/20 pointer-events-none"></div>
  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/30 to-transparent rounded-bl-full pointer-events-none"></div>
  
  <div className="relative z-10 p-8 h-full">
    {isLoadingFocusedComplain ? (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="w-8 h-8 border-4 border-slate-300 border-t-slate-600 rounded-full animate-spin"></div>
        <span className="mt-2 text-slate-500">Loading complaint details...</span>
      </div>
    ) : focusComplain ? (
      <div className="h-full flex flex-col">
        {/* Header with gradient accent */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              Complaint Details
            </h2>
          </div>
          <div className="w-12 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
        </div>

        {/* Content with improved spacing and visual hierarchy */}
        <div ref={complainDetailsRef} className="space-y-6 flex-1 overflow-y-auto" data-lenis-prevent>
          {/* Title Section */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-slate-200/50 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Title</p>
            </div>
            <p className="text-xl font-bold text-slate-800 leading-tight">{focusComplain.title}</p>
          </div>

          {/* Description Section */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-slate-200/50 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Description</p>
            </div>
            <p className="text-slate-700 leading-relaxed text-sm">{focusComplain.description}</p>
          </div>

          {/* Status Section */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-slate-200/50 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</p>
              </div>
            </div>
            <span className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all duration-200 hover:scale-105 ${
              focusComplain.activeStatus === 'pending' ? 'bg-gradient-to-r from-amber-50 to-orange-50 text-amber-800 border-amber-300 shadow-amber-100' :
              focusComplain.activeStatus === 'ongoing' ? 'bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-800 border-blue-300 shadow-blue-100' :
              focusComplain.activeStatus === 'completed' ? 'bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-800 border-emerald-300 shadow-emerald-100' :
              'bg-gradient-to-r from-slate-50 to-gray-50 text-slate-800 border-slate-300 shadow-slate-100'
            } shadow-md`}>
              <span className={`w-3 h-3 rounded-full mr-3 animate-pulse ${
                focusComplain.activeStatus === 'pending' ? 'bg-amber-500 shadow-lg shadow-amber-200' :
                focusComplain.activeStatus === 'ongoing' ? 'bg-blue-500 shadow-lg shadow-blue-200' :
                focusComplain.activeStatus === 'completed' ? 'bg-emerald-500 shadow-lg shadow-emerald-200' :
                'bg-slate-500 shadow-lg shadow-slate-200'
              }`}></span>
              {focusComplain.activeStatus}
            </span>
          </div>

          {/* Technician Section */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-slate-200/50 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Assigned Technician</p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p className="font-semibold text-slate-800">{focusComplain.technician || "Not assigned"}</p>
              </div>
              <div className="relative">
                <select
                  value={selectedTechnician}
                  onChange={(e) => {
                    setSelectedTechnician(e.target.value);
                    assignTechnician(e.target.value, focusComplain.complainId);
                  }}
                  className="appearance-none bg-gradient-to-r from-white to-slate-50 border-2 border-slate-200 rounded-xl px-3 py-2 pr-8 text-sm font-medium text-slate-700 hover:border-blue-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition-all duration-200 cursor-pointer shadow-sm backdrop-blur-sm"
                >
                  <option value="">Assign Technician</option>
                  {technicians.map(tech => (
                    <option key={tech._id} value={tech._id}>{tech.username}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Submitted By Section */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-slate-200/50 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Submitted By</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-slate-800">{focusComplain.username}</p>
                <p className="text-sm text-slate-600">({focusComplain.email})</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ) : (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          {/* Enhanced empty state */}
          <div className="relative mb-6">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl flex items-center justify-center shadow-lg border border-slate-200">
              <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            {/* Floating elements for visual interest */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-60 animate-bounce"></div>
            <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-emerald-200 to-cyan-200 rounded-full opacity-60 animate-pulse"></div>
          </div>
          
          <h3 className="text-xl font-bold bg-gradient-to-r from-slate-700 to-slate-500 bg-clip-text text-transparent mb-3">
            Select a Complaint
          </h3>
          <p className="text-slate-500 max-w-xs mx-auto leading-relaxed">
            Click on a complaint from the list to view its details
          </p>
          
          {/* Subtle call-to-action indicator */}
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
            <div className="w-1 h-1 bg-slate-300 rounded-full animate-pulse"></div>
            <div className="w-1 h-1 bg-slate-300 rounded-full animate-pulse delay-75"></div>
            <div className="w-1 h-1 bg-slate-300 rounded-full animate-pulse delay-150"></div>
          </div>
        </div>
      </div>
    )}
                </div>
              </div>

        </div>

        <div className="h-10"></div>
    </div>
    <ToastContainer />
    </>
  )
}

export default HomeAdmin