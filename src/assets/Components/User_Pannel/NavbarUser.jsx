import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { BsHddNetworkFill } from "react-icons/bs"
import { TbDoorExit } from "react-icons/tb"
import { Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const NavbarUser = () => {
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
            {/* Navbar - Desktop (Floating, Transparent) */}
            <div className="hidden md:flex fixed top-4 left-0 right-0 z-[999]">
                <div className="mx-auto w-[97vw] px-4">
                    <div className="flex items-center justify-between bg-white/10 backdrop-blur-md rounded-2xl px-6 py-3 shadow-lg border border-white/20">
                        {/* Brand */}
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center">
                                <BsHddNetworkFill className="text-lg" />
                            </div>
                            <div className="leading-tight">
                                <p className="text-sm font-semibold text-gray-900">ResolveIQ</p>
                                <p className="text-xs text-gray-500">Technician Panel</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                        <NavLink
                        to="/user/home"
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
                        to="/user/complain"
                        className={({ isActive }) =>
                            `px-4 py-2 font-medium transition-all duration-200 rounded-lg
                             ${isActive 
                                ? "text-[#3498DB] bg-white/20" 
                                : "text-gray-800 hover:text-[#1F3A93] hover:bg-white/30"}` 
                        }
                    >
                        Complain
                    </NavLink>

                    <NavLink
                        to="/user/profile"
                        className={({ isActive }) =>
                            `px-4 py-2 font-medium transition-all duration-200 rounded-lg
                             ${isActive 
                                ? "text-[#3498DB] bg-white/20" 
                                : "text-gray-800 hover:text-[#1F3A93] hover:bg-white/30"}` 
                        }
                    >
                        Profile
                    </NavLink>
                        </div>

                        {/* Right Actions */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleLogout}
                                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-white/20 active:bg-white/30 transition-colors"
                            >
                                <span>Logout</span>
                                <TbDoorExit className="text-base" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navbar - Mobile (Floating, Transparent) */}
            <div className="md:hidden fixed top-4 left-0 right-0 z-[999] px-4">
                <div className="bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-white/20">
                    <div className="flex items-center justify-between px-4 py-3">
                        {/* Brand */}
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center">
                                <BsHddNetworkFill className="text-base" />
                            </div>
                            <span className="text-sm font-semibold text-gray-900">ResolveIQ</span>
                        </div>

                        <button
                            onClick={toggleMobileMenu}
                            className="p-2 rounded-md border border-white/30 text-gray-800 hover:bg-white/20 active:bg-white/30"
                        >
                            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                    {/* Mobile Sheet */}
                    {isMobileMenuOpen && (
                        <div className="px-4 pb-4 pt-2 border-t border-white/20 bg-white/10 backdrop-blur-md rounded-b-xl">
                            <div className='flex-col flex text-center gap-6'>
                                    <NavLink
                                            to="/technician/home"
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
                                            to="/technician/profile"
                                            className={({ isActive }) =>
                                                `px-4 py-2 font-medium transition-all duration-200 rounded-lg
                                                ${isActive 
                                                    ? "text-[#3498DB] bg-white/20" 
                                                    : "text-gray-800 hover:text-[#1F3A93] hover:bg-white/30"}` 
                                            }
                                        >
                                            User
                                        </NavLink>
                                    
                                <button
                                    onClick={() => {
                                        handleLogout()
                                        setIsMobileMenuOpen(false)
                                    }}
                                    className="w-full inline-flex items-center justify-center gap-2 "
                                >
                                    <span>Logout</span>
                                    <TbDoorExit className="text-base" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}
export default NavbarUser