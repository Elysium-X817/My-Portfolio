import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav className="w-full flex justify-between items-center px-8 py-4 bg-[#18181b]/90 backdrop-blur-md text-white sticky top-0 z-50 border-b border-gray-800">
            <h1 className="text-2xl font-bold tracking-wider text-cyan-400">Elysium</h1>
            <ul className="flex items-center space-x-8 text-sm sm:text-base font-medium">
                <li><Link href='/' className="hover:text-cyan-400 transition duration-200">Home</Link></li>
                <li><Link href='#about' className="hover:text-cyan-400 transition duration-200">About</Link></li>
                <li><Link href='#projects' className="hover:text-cyan-400 transition duration-200">Projects</Link></li>
                <li><Link href='#contact' className="hover:text-cyan-400 transition duration-200">Contact</Link></li>
            </ul>
        </nav>
    )
}

export default Navbar


//  className='text-cyan-700 font-semibold font-sans hover:text-[#67022C] hover:tracking-widest transition duration-300 ease-in-out'
//  className='text-cyan-700 font-semibold font-sans hover:text-[#67022C] hover:tracking-widest transition duration-300 ease-in-out'
//  className='text-cyan-700 font-semibold font-sans hover:text-[#67022C] hover:tracking-widest transition duration-300 ease-in-out'
//  className='text-cyan-700 font-semibold font-sans hover:text-[#67022C] hover:tracking-widest transition duration-300 ease-in-out'
//  className='text-cyan-700 font-semibold font-sans hover:text-[#67022C] hover:tracking-widest transition duration-300 ease-in-out'