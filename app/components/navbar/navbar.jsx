import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav className='navbar flex justify-evenly items-center p-4 bg-[#4A4A4D]/90 backdrop-blur-sm text-white sticky z-20 top-0'>
            <h1 className='text-2xl font-semibold'>Elysium</h1>
            <ul className='flex space-x-6'>
                <li className='text-cyan-700 font-semibold font-sans hover:text-[#67022C] hover:tracking-widest transition duration-300 ease-in-out'><Link href='/'>Home</Link></li>
                <li className='text-cyan-700 font-semibold font-sans hover:text-[#67022C] hover:tracking-widest transition duration-300 ease-in-out'><Link href='#about'>About</Link></li>
                <li className='text-cyan-700 font-semibold font-sans hover:text-[#67022C] hover:tracking-widest transition duration-300 ease-in-out'><Link href='#projects'>Projects</Link></li>
                <li className='text-cyan-700 font-semibold font-sans hover:text-[#67022C] hover:tracking-widest transition duration-300 ease-in-out'><Link href='#contact'>Contact</Link></li>
                <li className='text-cyan-700 font-semibold font-sans hover:text-[#67022C] hover:tracking-widest transition duration-300 ease-in-out'><Link href='/control'>Control</Link></li>
            </ul>
        </nav>
    )
}

export default Navbar