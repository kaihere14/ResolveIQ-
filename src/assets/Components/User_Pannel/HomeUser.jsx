import React, { useEffect, useState } from 'react'
import axios from 'axios'

const HomeUser = () => {
  const [profile, setProfile] = useState(null)
  const [isProfileLoaded, setProfileLoaded] = useState(false)
  const [counts, setCounts] = useState({ pending: 0, ongoing: 0, completed: 0 })
  const [complaints, setComplaints] = useState([])
  const [isLoading, setLoading] = useState(false)

  // Fetch user profile
  const fetchUserProfile = async () => {
    setLoading(true)
    const accessToken = localStorage.getItem("accessToken")
    try {
      const response = await axios.get(
        "https://resolvebackend.vercel.app/api/users/adminProfile",
        { headers: { Authorization: `Bearer ${accessToken}` } }
      )
      setProfile(response.data.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  // Fetch user complaints with populated technician data
  const fetchUserComplaints = async () => {
    const accessToken = localStorage.getItem("accessToken")
    try {
      const response = await axios.get(
        "https://resolvebackend.vercel.app/api/complain/userComplains",
        { headers: { Authorization: `Bearer ${accessToken}` } }
      )
      // Sort complaints: ongoing > pending > completed
      const sortedComplaints = response.data.data.sort((a, b) => {
        const statusOrder = { ongoing: 1, pending: 2, completed: 3 }
        return statusOrder[a.activeStatus] - statusOrder[b.activeStatus]
      })
      setComplaints(sortedComplaints)
    } catch (error) {
      console.error(error)
    }
  }

  // Count statuses
  const updateCounts = () => {
    if (!complaints || complaints.length === 0) {
      setCounts({ pending: 0, ongoing: 0, completed: 0 })
      return
    }
    let pending = 0, ongoing = 0, completed = 0
    complaints.forEach((c) => {
      if (c.activeStatus === "pending") pending++
      else if (c.activeStatus === "ongoing") ongoing++
      else if (c.activeStatus === "completed") completed++
    })
    setCounts({ pending, ongoing, completed })
  }

  // Status UI helpers
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-50 text-yellow-700 border-yellow-200'
      case 'ongoing': return 'bg-blue-50 text-blue-700 border-blue-200'
      case 'completed': return 'bg-green-50 text-green-700 border-green-200'
      default: return 'bg-gray-50 text-gray-700 border-gray-200'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case 'ongoing':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )
      case 'completed':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      default: return null
    }
  }

  // Lifecycle
  useEffect(() => {
    fetchUserProfile()
    fetchUserComplaints()
  }, [])

  useEffect(() => {
    if (profile) setProfileLoaded(true)
  }, [profile])

  useEffect(() => {
    updateCounts()
  }, [complaints])

  // Loading screen
  if (isLoading) {
    return (
      <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="relative inline-flex items-center justify-center mb-6">
            <div className="w-16 h-16 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
          <h2 className="text-lg font-medium text-gray-900 mb-1">Loading your dashboard</h2>
          <p className="text-sm text-gray-500">Please wait a moment...</p>
        </div>
      </div>
    )
  }

  // Dashboard UI
  if (isProfileLoaded && profile) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Profile Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="h-20 w-20 rounded-full bg-white/90 text-indigo-600 flex items-center justify-center text-3xl font-bold shadow-lg mb-3">
                      {profile?.username ? profile.username.charAt(0).toUpperCase() : "U"}
                    </div>
                    <h2 className="text-xl font-semibold text-white mb-1">
                      {profile?.username || "User"}
                    </h2>
                    <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-white/20 text-white border border-white/30">
                      {profile?.role || "member"}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="text-sm text-gray-900 font-medium break-all">{profile?.email || "Not provided"}</p>
                    </div>
                  </div>

                  {/* User ID */}
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                    </svg>
                    <div>
                      <p className="text-xs text-gray-500">User ID</p>
                      <p className="text-sm text-gray-900 font-medium font-mono">{profile?._id || "Not available"}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-3">
                {/* Pending */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Pending</p>
                    <p className="text-2xl font-bold text-gray-900">{counts.pending}</p>
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-yellow-100 flex items-center justify-center text-yellow-600">
                    {getStatusIcon("pending")}
                  </div>
                </div>

                {/* Ongoing */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Ongoing</p>
                    <p className="text-2xl font-bold text-gray-900">{counts.ongoing}</p>
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                    {getStatusIcon("ongoing")}
                  </div>
                </div>

                {/* Completed */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Completed</p>
                    <p className="text-2xl font-bold text-gray-900">{counts.completed}</p>
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center text-green-600">
                    {getStatusIcon("completed")}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="border-b border-gray-200 bg-white px-6 py-5 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">My Complaints</h2>
                    <p className="text-sm text-gray-500">Track and manage your submissions</p>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-4 py-2 border border-gray-200">
                    <span className="text-2xl font-bold text-gray-900">{complaints.length}</span>
                    <span className="text-sm text-gray-600">Total</span>
                  </div>
                </div>

                <div className="p-6">
                  {complaints.length === 0 ? (
                    <div className="text-center py-20">
                      <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gray-100">
                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-1">No complaints yet</h3>
                      <p className="text-sm text-gray-500">Your submitted complaints will appear here</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[calc(100vh-280px)] overflow-y-auto pr-2">
                      {complaints.map((c, i) => (
                        <div key={c._id || i}
                          className="bg-white rounded-xl border border-gray-200 p-5 hover:border-gray-300 hover:shadow-md transition">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-base font-semibold text-gray-900">
                                  {c.title || "Untitled Complaint"}
                                </h3>
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border ${getStatusColor(c.activeStatus)}`}>
                                  {getStatusIcon(c.activeStatus)}
                                  <span className="capitalize">{c.activeStatus || "Unknown"}</span>
                                </span>
                              </div>
                              <p className="text-sm text-gray-600">{c.description || "No description provided"}</p>
                            </div>
                          </div>

                          {/* Technician Info Section - Only for Ongoing Complaints */}
                          {c.activeStatus === "ongoing" && c.technician && (
                            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                                  {c.technician.charAt(0).toUpperCase()}
                                </div>
                                <div className="flex-1">
                                  <p className="text-xs text-blue-600 font-medium">Assigned Technician</p>
                                  <p className="text-sm text-blue-900 font-semibold">
                                    {c.technician}
                                  </p>
                                  {c.verifyOtp && (
                                    <div className="mt-2 inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-md border border-blue-300">
                                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                      </svg>
                                      <span className="text-xs text-blue-600 font-medium">Verification OTP:</span>
                                      <span className="text-sm text-blue-900 font-bold tracking-wider">{c.verifyOtp}</span>
                                    </div>
                                  )}
                                </div>
                                <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
                              </div>
                            </div>
                          )}

                          <div className="flex items-center flex-wrap gap-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
                            <div className="flex items-center gap-1.5">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span>{c.createdAt ? new Date(c.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "N/A"}</span>
                            </div>

                            {c.category && (
                              <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                </svg>
                                <span>{c.category}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}

export default HomeUser