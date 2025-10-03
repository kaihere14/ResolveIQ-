import React, { useEffect, useState } from 'react'
import axios from 'axios'
import TiltedCard from '../../../ReactBits/Crard'
import { toast, ToastContainer } from 'react-toastify'

const ComplainUser = () => {
    const [profile,setProfile] = useState(null)
    const [profileLoad,setProfileLoad] = useState(false)
    const [count,setCount] = useState([])
    const [complains,setComplains] = useState([])
    const [isLoading,setLoading] = useState(false)
    const [form,setForm] = useState({ title:"", description:"" })


    const userProfile =async()=>{
        setLoading(true)
        const accessToken = localStorage.getItem("accessToken")
        try {
          const response = await axios.get("https://resolvebackend.vercel.app/api/users/adminProfile",{
            headers:{
              Authorization : `Bearer ${accessToken}`
            }
          })
          setProfile(response.data.data)
          setLoading(false)
        } catch (error) {
          console.log(error)
          setLoading(false)
        }
      }

    const userComplain = async()=>{
        const accessToken = localStorage.getItem("accessToken")
        try {
            const response = await axios.get("https://resolvebackend.vercel.app/api/complain/userComplains",{
                headers:{
                    Authorization : `Bearer ${accessToken}`
                }
            })
            setComplains(response.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    const complainRegister = async(description, title)=>{
        const accessToken = localStorage.getItem("accessToken")
       
        try {
            const response = await axios.post("https://resolvebackend.vercel.app/api/complain/register",form,{
                headers:{
                    Authorization : `Bearer ${accessToken}`
                }
            })
            toast.success("Complain Registered successfully")
        } catch (error) {
            console.log(error)
        }
    }

    const counter = ()=>{
        let pending = 0
        let ongoing = 0
        let completed = 0
        complains.forEach((c)=>{
            if (c.activeStatus === "pending") pending++
            else if (c.activeStatus === "ongoing") ongoing++
            else if (c.activeStatus === "completed") completed++
        })
        setCount({
            pending,
            ongoing,
            completed
        })
    }

    useEffect(()=>{
        userProfile()
        userComplain()
    },[])

    useEffect(()=>{
        setProfileLoad(true)
    },[profile])
    useEffect(()=>{
        counter()
    },[complains])

    if (isLoading) {
        return (
            <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="relative inline-flex items-center justify-center mb-6">
                        <div className="w-16 h-16 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
                        <div className="absolute w-3 h-3 bg-indigo-600 rounded-full animate-pulse"></div>
                    </div>
                    <h2 className="text-lg font-medium text-gray-700 mb-2">Loading Profile</h2>
                    <p className="text-sm text-gray-500">Please wait while we fetch your information...</p>
                </div>
            </div>
        );
    }

    if(profileLoad){
        return (
            <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
    <ToastContainer/>
    
    {/* Main Content */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Profile Section - Left */}
            <div className="lg:col-span-4">
                <TiltedCard
                    imageSrc="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMB/aeJ7sIAAAAASUVORK5CYII="
                    altText=" "
                    captionText={profile.username || "User"}
                    containerHeight="460px"
                    containerWidth="100%"
                    imageHeight="460px"
                    imageWidth="100%"
                    scaleOnHover={1.04}
                    rotateAmplitude={5}
                    showMobileWarning={false}
                    showTooltip={false}
                    displayOverlayContent={true}
                    overlayContent={
                        <div className="w-full max-w-lg mt-10 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden">
                            {/* Stats Grid */}
                            <div className="px-6 pt-6">
                                <div className="grid grid-cols-3 gap-3">
                                    <div className="rounded-xl border border-gray-200/80 bg-gradient-to-br from-amber-50 to-orange-50 px-4 py-3 hover:shadow-md transition-shadow">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-600">Pending</span>
                                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                                        </div>
                                        <div className="text-2xl font-bold text-gray-900">{count.pending}</div>
                                    </div>
                                    <div className="rounded-xl border border-gray-200/80 bg-gradient-to-br from-blue-50 to-cyan-50 px-4 py-3 hover:shadow-md transition-shadow">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[10px] uppercase tracking-wider font-semibold text-blue-600">Ongoing</span>
                                            <span className="h-2.5 w-2.5 rounded-full bg-blue-500 animate-pulse"></span>
                                        </div>
                                        <div className="text-2xl font-bold text-gray-900">{count.ongoing}</div>
                                    </div>
                                    <div className="rounded-xl border border-gray-200/80 bg-gradient-to-br from-emerald-50 to-teal-50 px-4 py-3 hover:shadow-md transition-shadow">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[10px] uppercase tracking-wider font-semibold text-emerald-600">Completed</span>
                                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                                        </div>
                                        <div className="text-2xl font-bold text-gray-900">{count.completed}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Profile Info */}
                            <div className="p-8">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg">
                                        {profile.username ? profile.username.charAt(0).toUpperCase() : "U"}
                                    </div>
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
                                            {profile.username || "User"}
                                        </h1>
                                        <div className="mt-2 inline-flex items-center gap-2">
                                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200">
                                                {profile.role || "member"}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-5">
                                    <div className="flex items-start gap-4 p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
                                        <div className="flex-shrink-0">
                                            <span className="text-sm font-semibold text-gray-600">Email</span>
                                        </div>
                                        <span className="text-sm text-gray-900 break-all">{profile.email || "—"}</span>
                                    </div>
                                    <div className="flex items-start gap-4 p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
                                        <div className="flex-shrink-0">
                                            <span className="text-sm font-semibold text-gray-600">User ID</span>
                                        </div>
                                        <span className="text-sm text-gray-900 break-all font-mono">{profile._id || "—"}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-4 flex items-center justify-between border-t border-gray-200/50">
                                <span className="text-xs font-medium text-gray-600">Profile Information</span>
                                <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                                    Up to date
                                </span>
                            </div>
                        </div>
                    }
                />
            </div>

            {/* Complaint Form - Right */}
            <div className="lg:col-span-8">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden h-full flex flex-col">
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5">
                        <h2 className="text-xl font-bold text-white">Submit a Complaint</h2>
                        <p className="text-indigo-100 text-sm mt-1">Fill in the details below to register your complaint</p>
                    </div>

                    <form 
                        onSubmit={(e) => {
                            e.preventDefault();
                            complainRegister(form.description, form.title).then(() => {
                                setForm({ title: "", description: "" });
                                userComplain();
                            });
                        }} 
                        className="p-6 space-y-6 flex-1 flex flex-col"
                    >
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Complaint Title
                            </label>
                            <input 
                                value={form.title} 
                                onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))} 
                                type="text" 
                                placeholder="Enter a clear and concise title" 
                                className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white hover:border-gray-300 transition-colors" 
                                required 
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Description
                            </label>
                            <textarea 
                                value={form.description} 
                                onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))} 
                                rows="6" 
                                placeholder="Provide detailed information about your complaint..." 
                                className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white hover:border-gray-300 transition-colors resize-none flex-1" 
                                required 
                            />
                            <p className="mt-2 text-xs text-gray-500">Be as specific as possible to help us resolve your issue quickly</p>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 mt-auto">
                            <button 
                                type="button" 
                                onClick={() => setForm({ title: "", description: "" })} 
                                className="px-5 py-2.5 text-sm font-medium rounded-xl border-2 border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all"
                            >
                                Clear
                            </button>
                            <button 
                                type="submit" 
                                className="px-6 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all"
                            >
                                Submit Complaint
                            </button>
                        </div>
                    </form>
                </div>
            </div>

        </div>
    </div>
</div>
        )
    }

    return null
}

export default ComplainUser