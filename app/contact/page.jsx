import React from 'react'
import { FaLinkedin, FaGithub, FaInstagram, FaFacebook } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="bg-[#18181b] text-white py-24 px-6">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="text-center flex flex-col gap-3">
          <h2 className="text-3xl sm:text-5xl font-bold text-cyan-400">Get In Touch</h2>
          <p className="text-gray-300 text-lg max-w-xl mx-auto"> I am available for freelance work and full-time collaborations. Send me a message or connect via social platforms! </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <form className="bg-[#24242c] p-8 rounded-2xl border border-gray-700/60 flex flex-col gap-5 shadow-xl">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-300">Name</label>
              <input type="text" placeholder="Your Name" required className="bg-[#18181b] border border-gray-700 focus:border-cyan-400 outline-none py-3 px-4 rounded-lg text-white" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-300">Email</label>
              <input type="email" placeholder="Your E-mail" required className="bg-[#18181b] border border-gray-700 focus:border-cyan-400 outline-none py-3 px-4 rounded-lg text-white" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-300">Subject (Optional)</label>
              <input type="text" placeholder="e.g., Job Opportunity" className="bg-[#18181b] border border-gray-700 focus:border-cyan-400 outline-none py-3 px-4 rounded-lg text-white" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-300">Message</label>
              <textarea rows={4} placeholder="Your Message..." required className="bg-[#18181b] border border-gray-700 focus:border-cyan-400 outline-none py-3 px-4 rounded-lg text-white resize-none" ></textarea>
            </div>
            <button type="submit" className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-3 px-6 rounded-lg transition duration-300 mt-2">
              Send Message
            </button>
          </form>
          <div className="flex flex-col justify-center gap-4 h-full">
            <h3 className="text-2xl font-semibold text-orange-400 mb-2">Connect with me</h3>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-[#24242c] border border-gray-700 p-4 rounded-xl hover:border-cyan-400 transition">
              <FaLinkedin className="text-2xl text-cyan-400" />
              <span className="font-semibold">LinkedIn Profile</span>
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-[#24242c] border border-gray-700 p-4 rounded-xl hover:border-cyan-400 transition">
              <FaGithub className="text-2xl text-cyan-400" />
              <span className="font-semibold">GitHub Profile</span>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-[#24242c] border border-gray-700 p-4 rounded-xl hover:border-cyan-400 transition">
              <FaInstagram className="text-2xl text-cyan-400" />
              <span className="font-semibold">Instagram Profile</span>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 bg-[#24242c] border border-gray-700 p-4 rounded-xl hover:border-cyan-400 transition">
              <FaFacebook className="text-2xl text-cyan-400" />
              <span className="font-semibold">Facebook Profile</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact