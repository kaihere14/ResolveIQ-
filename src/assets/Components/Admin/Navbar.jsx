import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { BsHddNetworkFill } from "react-icons/bs";
import { TbDoorExit } from "react-icons/tb";
import { Navigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isLogout, setIsLogut] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    
    const handleLogout = () => {
        localStorage.setItem('role', '')
        localStorage.setItem('accessToken', '')
        setIsLogut(true)
    }
    
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }
    
    if (isLogout === true) {
        return <Navigate to="/login" />
    }
    
    return (
        <>
            {/* Desktop Navbar */}
            <div className='hidden  md:flex min-w-90 z-[999] sticky top-2 bg-[#5f5f5f]/10 backdrop-blur-[10px] rounded-4xl py-3 px-6 justify-between items-center shadow-sm'>
                <div className="logo bg-white/20 backdrop-blur-[12px] p-3 rounded-2xl hover:bg-white/30 transition-colors duration-200">
                    <BsHddNetworkFill className='text-2xl text-[#1F3A93] hover:text-[#3498DB] transition-colors duration-200' />
                </div>
                
                <div className="center flex gap-6">
                    <NavLink
                        to="/admin/home"
                        className={({ isActive }) =>
                            `px-4 py-2 font-medium transition-all duration-200 rounded-lg
                             ${isActive 
                                ? "text-[#3498DB] bg-white/20" 
                                : "text-gray-800 hover:text-[#1F3A93] hover:bg-white/30"}` 
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/admin/user-register"
                        className={({ isActive }) =>
                            `px-4 py-2 font-medium transition-all duration-200 rounded-lg
                             ${isActive 
                                ? "text-[#3498DB] bg-white/20" 
                                : "text-gray-800 hover:text-[#1F3A93] hover:bg-white/30"}` 
                        }
                    >
                        User
                    </NavLink>

                    <NavLink
                        to="/admin/offer"
                        className={({ isActive }) =>
                            `px-4 py-2 font-medium transition-all duration-200 rounded-lg
                             ${isActive 
                                ? "text-[#3498DB] bg-white/20" 
                                : "text-gray-800 hover:text-[#1F3A93] hover:bg-white/30"}` 
                        }
                    >
                        Offer
                    </NavLink>
                </div>
                
                <div className="right">
                    <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-gray-800 hover:text-red-500 font-medium transition-colors duration-200 rounded-lg hover:bg-white/10">
                        <span>Logout</span>
                        <TbDoorExit className="text-lg" /> 
                    </button>
                </div>      
            </div>

            {/* Mobile Navbar */}
            <div className='md:hidden z-[999] sticky top-2 bg-[#5f5f5f]/10 backdrop-blur-[10px] rounded-2xl mx-4 py-3 px-4 shadow-sm'>
                <div className="flex justify-between items-center">
                    <div className="logo bg-white/20 backdrop-blur-[12px] p-2.5 rounded-xl hover:bg-white/30 transition-colors duration-200">
                        <BsHddNetworkFill className='text-xl text-[#1F3A93] hover:text-[#3498DB] transition-colors duration-200' />
                    </div>
                    
                    <button
                        onClick={toggleMobileMenu}
                        className="p-2 text-gray-800 hover:text-[#1F3A93] transition-colors duration-200 rounded-lg hover:bg-white/20"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
                
                {/* Mobile Menu */}
                <div className={`transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                    <div className="flex flex-col space-y-2">
                        <NavLink
                            to="/admin/home"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={({ isActive }) =>
                                `px-4 py-3 font-medium transition-all duration-200 rounded-lg text-center
                                 ${isActive 
                                    ? "text-[#3498DB] bg-white/20" 
                                    : "text-gray-800 hover:text-[#1F3A93] hover:bg-white/30"}` 
                            }
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/admin/user-register"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={({ isActive }) =>
                                `px-4 py-3 font-medium transition-all duration-200 rounded-lg text-center
                                 ${isActive 
                                    ? "text-[#3498DB] bg-white/20" 
                                    : "text-gray-800 hover:text-[#1F3A93] hover:bg-white/30"}` 
                            }
                        >
                            User
                        </NavLink>

                        <NavLink
                            to="/admin/offer"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={({ isActive }) =>
                                `px-4 py-3 font-medium transition-all duration-200 rounded-lg text-center
                                 ${isActive 
                                    ? "text-[#3498DB] bg-white/20" 
                                    : "text-gray-800 hover:text-[#1F3A93] hover:bg-white/30"}` 
                            }
                        >
                            Offer
                        </NavLink>
                        
                        <button 
                            onClick={() => {
                                handleLogout()
                                setIsMobileMenuOpen(false)
                            }} 
                            className="flex items-center justify-center gap-2 px-4 py-3 text-gray-800 hover:text-red-500 font-medium transition-colors duration-200 rounded-lg hover:bg-white/10"
                        >
                            <span>Logout</span>
                            <TbDoorExit className="text-lg" /> 
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar