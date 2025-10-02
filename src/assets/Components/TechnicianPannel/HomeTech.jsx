import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const HomeTech = () => {
    const[complains,setComplains] = useState([])
    const[technician,setTechnician] = useState(null)
    const [ongoing,setOnGoing] = useState(0)
    const [completed,setCompleted] = useState(0)
    const [selectedComplaint, setSelectedComplaint] = useState(null)
      const [loadingComplains, setLoadingComplains] = useState(false)
    const [otpValue, setOtpValue] = useState('')

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        })
    }

    const fetchComplains = async()=>{
        const accessToken = localStorage.getItem("accessToken")
        try {
            setLoadingComplains(true)
            const response = await axios.get("https://resolvebackend.vercel.app/api/technician/complainData",{
                headers:{
                    Authorization : `Bearer ${accessToken}`
                }
            })
        setComplains(response.data.data)
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to load complaints")
            
        }
        finally {
            setLoadingComplains(false)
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
            toast.error(error?.response?.data?.message || "Failed to load technician details")
        }
    }
    const changeStatus = async (id, verifyOtp) => 
      {
      const accessToken = localStorage.getItem("accessToken")
      const data = {
        id,
        verifyOtp
      }
      try {
        const response = await axios.post("https://resolvebackend.vercel.app/api/technician/changeStatus", data, {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        })
        toast.success("Status updated successfully")
        // Clear OTP input after successful update
        setOtpValue('')
        // Refresh complaints after status change
        fetchComplains()
        // Clear selected complaint if it was completed
        if (selectedComplaint?._id === id) {
          setSelectedComplaint(null)
        }
      } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to update status")
      }
    }
    const countComplains = ()=>{
        let ongoing = 0
        let completed = 0
        complains.forEach((data)=>{
            if(data.activeStatus === "ongoing"){
                ongoing++
            }else{
                completed++
            }
        })
        setOnGoing(ongoing)
        setCompleted(completed)
    }

    useEffect(()=>{
        fetchComplains()
        fetchTechnician()
    },[])
    
    useEffect(()=>{
        countComplains()
    },[complains])

    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-white'>
          <ToastContainer position="bottom-right" autoClose={2500} hideProgressBar newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover theme="colored" />
       
          <div className="px-4 sm:px-6 lg:px-10 py-6 space-y-6">
            {/* Stats & Profile Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
              {/* Ongoing Card */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Ongoing</p>
                    <p className='text-4xl font-bold text-gray-900 mt-2'>{ongoing}</p>
                  </div>
                  <div className="w-14 h-14 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <p className="text-gray-400 text-xs mt-3">Active complaints in progress</p>
              </div>

              {/* Completed Card */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Completed</p>
                    <p className='text-4xl font-bold text-gray-900 mt-2'>{completed}</p>
                  </div>
                  <div className="w-14 h-14 bg-emerald-600 rounded-lg flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <p className="text-gray-400 text-xs mt-3">Successfully resolved complaints</p>
              </div>

              {/* Profile Card */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                {technician ? (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-lg font-bold flex-shrink-0">
                        {technician.username?.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h2 className="text-base font-bold text-gray-900 capitalize truncate">{technician.username}</h2>
                        <p className="text-sm text-gray-500 truncate">{technician.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wide">Role</p>
                        <p className="text-sm font-semibold text-gray-900 capitalize mt-1">{technician.role}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400 uppercase tracking-wide">Joined</p>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{formatDate(technician.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 animate-pulse">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 w-32 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Complaints Section */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-6">
              {/* Complaints List */}
              <div className="lg:col-span-3 bg-white border border-gray-200 rounded-lg overflow-hidden">
                <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                  <h2 className="text-lg font-bold text-gray-900">All Complaints</h2>
                  <p className="text-sm text-gray-500 mt-1">Total: {complains.length}</p>
                </div>
                <div className="overflow-y-auto max-h-[calc(100vh-400px)] sm:max-h-[500px]">
                  {loadingComplains ? (
                    <div className="divide-y divide-gray-100">
                      {[...Array(5)].map((_, idx) => (
                        <div key={idx} className="p-4 sm:p-5 animate-pulse">
                          <div className="h-4 w-40 bg-gray-200 rounded mb-2"></div>
                          <div className="h-3 w-56 bg-gray-200 rounded"></div>
                        </div>
                      ))}
                    </div>
                  ) : complains.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                      {complains.map((data) => (
                        <div
                          key={data._id}
                          onClick={() => setSelectedComplaint(data)}
                          className={`p-4 sm:p-5 hover:bg-gray-50 transition-colors cursor-pointer border-l-4 ${
                            selectedComplaint?._id === data._id 
                              ? 'border-l-black bg-gray-50' 
                              : 'border-l-transparent'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <h3 className="text-base font-semibold text-gray-900 truncate">
                                {data.title}
                              </h3>
                              <p className="text-sm text-gray-500 truncate mt-1">
                                {data.user?.username || data.user?.email || 'Unknown User'}
                              </p>
                            </div>
                            <span
                              className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wide self-start sm:self-center ${
                                data.activeStatus === "completed"
                                  ? "bg-emerald-600 text-white"
                                  : data.activeStatus === "ongoing"
                                  ? "bg-amber-200 text-amber-900"
                                  : "bg-gray-200 text-gray-700"
                              }`}
                            >
                              {data.activeStatus}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-64 text-gray-400">
                      <div className="text-center">
                        <svg className="w-12 h-12 mx-auto mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className="text-sm font-medium">No complaints found</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Details Panel */}
              <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg overflow-hidden">
                {selectedComplaint ? (
                  <div className="h-full flex flex-col">
                    {/* Header */}
                    <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                      <div className="flex items-start justify-between">
                        <h2 className="text-lg font-bold text-gray-900">Complaint Details</h2>
                        <button 
                          onClick={() => setSelectedComplaint(null)}
                          className="lg:hidden text-gray-400 hover:text-gray-600"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                      {/* Title Section */}
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Title</label>
                        <p className="text-lg font-semibold text-gray-900 mt-2">{selectedComplaint.title}</p>
                      </div>

                      {/* Status */}
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</label>
                        <div className="mt-2">
                          <span
                            className={`inline-flex items-center px-4 py-2 rounded-md text-sm font-semibold uppercase tracking-wide ${
                              selectedComplaint.activeStatus === "completed"
                                ? "bg-emerald-600 text-white"
                                : selectedComplaint.activeStatus === "ongoing"
                                ? "bg-amber-200 text-amber-900"
                                : "bg-gray-200 text-gray-700"
                            }`}
                          >
                            {selectedComplaint.activeStatus}
                          </span>
                        </div>
                      </div>

                      {/* User */}
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Reported By</label>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                            {selectedComplaint.user?.username?.charAt(0).toUpperCase() || 'U'}
                          </div>
                          <div>
                            <p className="text-base font-semibold text-gray-900">
                              {selectedComplaint.user?.username || 'Unknown User'}
                            </p>
                            <p className="text-sm text-gray-500">
                              {selectedComplaint.user?.email || ''}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Description (if available) */}
                      {selectedComplaint.description && (
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Description</label>
                          <p className="text-sm text-gray-700 mt-2 leading-relaxed">{selectedComplaint.description}</p>
                        </div>
                      )}

                      {/* Dates */}
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                        {selectedComplaint.createdAt && (
                          <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Created</label>
                            <p className="text-sm text-gray-900 mt-2">{formatDate(selectedComplaint.createdAt)}</p>
                          </div>
                        )}
                        {selectedComplaint.updatedAt && (
                          <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Updated</label>
                            <p className="text-sm text-gray-900 mt-2">{formatDate(selectedComplaint.updatedAt)}</p>
                          </div>
                        )}
                      </div>

                      {/* ID */}
                      <div className="pt-4 border-t border-gray-100">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Complaint ID</label>
                        <p className="text-xs text-gray-600 mt-2 font-mono break-all">{selectedComplaint._id}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="border-t border-gray-200 bg-gray-50 px-6 py-4">
                      <div className="space-y-3">
                        {selectedComplaint.activeStatus === "ongoing" ? (
                          <>
                            <div className="flex gap-3">
                              <input
                                type="text"
                                value={otpValue}
                                onChange={(e) => setOtpValue(e.target.value)}
                                placeholder="Enter verification OTP"
                                className="flex-1 px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                maxLength={6}
                              />
                              <button 
                                onClick={() => changeStatus(selectedComplaint._id, otpValue)}
                                disabled={!otpValue.trim()}
                                className="px-4 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                Mark as Complete
                              </button>
                            </div>
                            <p className="text-xs text-gray-500">
                              Enter the verification OTP sent to the user to mark this complaint as completed.
                            </p>
                          </>
                        ) : (
                          <button 
                            disabled
                            className="w-full bg-gray-300 text-gray-500 px-4 py-2.5 rounded-lg text-sm font-semibold cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Completed
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center min-h-[300px] lg:min-h-[500px]">
                    <div className="text-center px-6">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-lg flex items-center justify-center">
                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Complaint</h3>
                      <p className="text-sm text-gray-500">
                        Click on any complaint from the list to view detailed information
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
    )
  }
export default HomeTech