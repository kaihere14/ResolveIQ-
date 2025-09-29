import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { BsHddNetworkFill } from "react-icons/bs"
import { TbDoorExit } from "react-icons/tb"
import { Menu, X } from 'lucide-react'

const Navbar2 = () => {
    const [isLogout, setIsLogout] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    
    const handleLogout = () => {
        localStorage.setItem('role', '')
        localStorage.setItem('accessToken', '')
        setIsLogout(true)
    }
    
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }
    
    if (isLogout) {
        return <Navigate to="/login" />
    }
    
    return (
        <>
            {/* Desktop Navbar */}
            <div className="hidden md:flex fixed top-4 left-0 right-0 z-[999] mx-auto max-w-7xl px-4">
                <div className="flex w-full items-center justify-between bg-white/10 backdrop-blur-lg rounded-3xl px-6 py-3 shadow-lg border border-white/20">
                    <div className="flex items-center">
                        <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl hover:bg-white/30 transition-all duration-200 hover:scale-105">
                            <BsHddNetworkFill className="text-2xl text-[#1F3A93] hover:text-[#3498DB] transition-colors duration-200" />
                        </div>
                    </div>
                    
                    <div className="flex items-center">
                        <button 
                            onClick={handleLogout} 
                            className="flex items-center gap-2 px-5 py-2.5 text-gray-800 hover:text-red-500 font-medium transition-all duration-200 rounded-xl hover:bg-white/20"
                        >
                            <span>Logout</span>
                            <TbDoorExit className="text-xl" /> 
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navbar */}
            <div className="md:hidden fixed top-4 left-0 right-0 z-[999] px-4">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20">
                    <div className="flex justify-between items-center px-4 py-3">
                        <div className="bg-white/20 backdrop-blur-md p-2.5 rounded-xl hover:bg-white/30 transition-all duration-200">
                            <BsHddNetworkFill className="text-xl text-[#1F3A93] hover:text-[#3498DB] transition-colors duration-200" />
                        </div>
                        
                        <button
                            onClick={toggleMobileMenu}
                            className="p-2 text-gray-800 hover:text-[#1F3A93] transition-colors duration-200 rounded-lg hover:bg-white/20"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                    
                    {/* Mobile Menu */}
                    {isMobileMenuOpen && (
                        <div className="px-4 pb-4 pt-2 border-t border-white/20 animate-in fade-in slide-in-from-top-2 duration-300">
                            <button 
                                onClick={() => {
                                    handleLogout()
                                    setIsMobileMenuOpen(false)
                                }} 
                                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-gray-800 hover:text-red-500 font-medium transition-all duration-200 rounded-xl hover:bg-white/20"
                            >
                                <span>Logout</span>
                                <TbDoorExit className="text-xl" /> 
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Navbar2