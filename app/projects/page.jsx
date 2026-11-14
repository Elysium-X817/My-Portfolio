import React from 'react'
import Image from 'next/image'

const Project = () => {
  const projectData = [
    {
      title: "Burger Delivery App",
      category: "A Builder Web",
      image: "/images/burger.png",
    },
    {
      title: "Impact Corporate",
      category: "Business Website",
      image: "/images/impact.png",
    },
    {
      title: "Developer Portfolio",
      category: "Personal Web App",
      image: "/images/portfolio.png",
    },
    {
      title: "Academy Portal",
      category: "Educational Website",
      image: "/images/business.png",
    },
  ];
  return (
    <section id="projects" className="bg-[#121212] py-24 px-6 text-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="text-center flex flex-col gap-3">
          <h2 className="text-3xl sm:text-5xl font-bold text-cyan-400">Featured Projects</h2>
          <p className="text-gray-400 text-lg">Here are a few projects I have worked on recently.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectData.map((item, index) => (
            <div key={index} className="bg-[#1e1e24] rounded-2xl overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition duration-300 group shadow-xl">
              <div className="relative h-64 w-full overflow-hidden">
                <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition duration-500 ease-in-out" />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-orange-400"> {item.category} </span>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition"> {item.title} </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Project