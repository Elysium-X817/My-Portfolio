import React from 'react'
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";

const Contact = () => {
    return (
        <div id='contact' className="bg-[#000000] text-white min-h-screen h-auto flex flex-col gap-6 p-6">
            <span className='flex flex-col gap-4'>
                <h1 className='text-teal-700 text-4xl font-semibold'>Contact Me</h1>
                <p className='text-white font-[600] font-sans text-xl leading-8 capitalize'>
                    I am available for freelance work and collaborations. Feel free to reach out to me via email or connect with me on social media.
                </p>
            </span>
            <span className='flex flex-col gap-6 ml-9'>
                <p className='text-5xl font-semibold text-white animate-fade-up'>Get in Touch:</p>
            </span>
            <div className='flex justify-center gap-20'>
                <form action="#" method='POST' className='flex flex-col gap-13 bg-[#2c2c2c] p-7 rounded-lg w-[500]'>
                    <div className='flex flex-col gap-5'>
                        <label htmlFor="">Name:</label>
                        <input type="text" placeholder='Your Name...' required className='border-1 border-teal-900 py-3 px-2 rounded' />
                    </div>
                    <div className='flex flex-col gap-5'>
                        <label htmlFor="">Email:</label>
                        <input type="email" placeholder='Your E-mail...' required className='border-1 border-teal-900 py-3 px-2 rounded' />
                    </div>
                    <div className='flex flex-col gap-5'>
                        <label htmlFor="">Subject(Optional)</label>
                        <input type="text" placeholder='e.g., Job Opportunity'  className='border-1 border-teal-900 py-3 px-2 rounded'/>
                    </div>
                    <div className='flex flex-col gap-5'>
                        <label htmlFor="">Message</label>
                        <textarea name="" rows={5} id="" placeholder='Your Message...' required className='border-1 border-teal-900 py-3 px-2 rounded'></textarea>
                    </div>
                    <div className='flex justify-center'>
                    <button type="submit" className='bg-[#769096] p-2 w-fit cursor-pointer hover:bg-[#8c8c8b] hover:shadow-[0px_0px_8px_white] rounded'>Send Message</button>
                    </div>
                </form>
                <span className='flex flex-col justify-around items-center'>
                    <button className='p-5 rounded-full text-xl text-[#37bbf6] bg-[#333333] cursor-pointer hover:bg-[#242424] duration-300 ease-in-out flex gap-5'><FaLinkedin className='text-2xl' /><span className='text-white'>My LinkedIn</span></button>
                    <button className='p-5 rounded-full text-xl text-[#37bbf6] bg-[#333333] cursor-pointer hover:bg-[#242424] duration-300 ease-in-out flex gap-5'><FaGithub  className='text-2xl' /><span className='text-white'>My GitHub</span></button>
                    <button className='p-5 rounded-full text-xl text-[#37bbf6] bg-[#333333] cursor-pointer hover:bg-[#242424] duration-300 ease-in-out flex gap-5'><FaInstagram  className='text-2xl' /><span className='text-white'>My Instagram</span></button>
                    <button className='p-5 rounded-full text-xl text-[#37bbf6] bg-[#333333] cursor-pointer hover:bg-[#242424] duration-300 ease-in-out flex gap-5'><FaFacebook  className='text-2xl' /><span className='text-white'>My FaceBook</span></button>
                </span>
            </div>
        </div>
    )
}

export default Contact