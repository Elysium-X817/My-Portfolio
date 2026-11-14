import React from 'react'

const About = () => {
  const skills = [
    {
      title: "HTML5 & CSS3",
      desc: "Writing clean structural code and building responsive, modern custom designs for all screen sizes.",
    },
    {
      title: "JavaScript (ES6+)",
      desc: "Writing dynamic web page logic, fetching data asynchronously, and manipulating the DOM smoothly.",
    },
    {
      title: "React.js",
      desc: "Building interactive user interfaces using modern functional components, hooks, and reusable UI blocks.",
    },
    {
      title: "Next.js",
      desc: "Creating fast web applications with static site generation, server-side rendering, and optimized routing.",
    },
  ];
  return (
    <section id="about" className="bg-[#18181b] text-white py-24 px-6">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        <div className="text-center flex flex-col gap-3">
          <h2 className="text-3xl sm:text-5xl font-bold text-cyan-400">Who I Am</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            I am a dedicated Front-End Web Developer focused on building clean, fast,
            and accessible, <span className='text-cyan-300'>easy for everyone to use,</span> web applications.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          <h3 className="text-2xl sm:text-3xl font-semibold text-center md:text-left text-orange-400">
            What I Bring To the Table: </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, idx) => (
              <div key={idx} className="bg-[#24242c] p-6 rounded-xl border border-gray-700/60 hover:border-cyan-400/50 transition duration-300 flex flex-col gap-2 shadow-lg">
                <h4 className="text-xl font-bold text-emerald-400">{skill.title}</h4>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-center text-lg text-cyan-300 font-medium">
          I am ready to collaborate, tackle exciting new web projects, and continue growing as a developer.
        </p>
      </div>
    </section>
  )
}

export default About