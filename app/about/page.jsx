import React from 'react'

const About = () => {
    return (
        <div id='about' className="bg-[#242424] text-white min-h-screen h-auto flex flex-col gap-6 p-6">
            <span className='flex flex-col items-center gap-4'>
                <h1 className='text-teal-700 text-4xl font-semibold'>Who I Am</h1>
                <center>
                    <p className='text-white font-[600] font-sans text-xl leading-8 capitalize'>
                        I am a dedicated Front-End Web Developer focused on building clean, fast,<br />
                        and accessible, <span className='text-cyan-300'>easy for everyone to use,</span> web applications.
                    </p>
                </center>
            </span>
            <span className='flex flex-col gap-6 ml-9'>
                <p className='text-5xl font-semibold text-white'>Here is what I bring to the table:</p>

                <ul className='flex flex-col gap-4'>
                    <li className='text-[#CB7768] text-xl leading-9 capitalize border-2 border-[#2c2c2c] rounded-lg px-6 py-4 w-fit'>
                        <strong className='text-emerald-300 font-[700]'>HTML5 & CSS3:</strong> Writing clean markup code that structures content<br />
                        and building responsive, custom designs for all screen sizes.
                    </li>
                    <li className='text-[#CB7740] text-xl leading-9 capitalize border-2 border-[#2c2c2c] rounded-lg px-6 py-4 w-fit'>
                        <strong className='text-emerald-300 font-[700]'>JavaScript (ES6+):</strong> Writing clear logic instructions for how web pages act,
                        working<br /> with asynchronous data getting information from servers in the background,
                        and manipulating the DOM<br /> &lt;updating web page content instantly.
                    </li>
                    <li className='text-[#CB7759] text-xl leading-9 capitalize border-2 border-[#2c2c2c] rounded-lg px-6 py-4 w-fit'>
                        <strong className='text-emerald-300 font-[700]'>React.js:</strong> Building interactive user interfaces using modern functional<br />
                        components, Hooks special functions that manage state and actions,<br /> and reusable UI blocks.
                    </li>
                    <li className='text-[#CB7788] text-xl leading-9 capitalize border-2 border-[#2c2c2c] rounded-lg px-6 py-4 w-fit'>
                        <strong className='text-emerald-300 font-[700]'>Next.js:</strong> Building fast web applications with static generation&gt;<br />
                        pre-building pages for quick loading and optimized page routing.
                    </li>
                </ul>
            </span>
            <p className='text-xl font-semibold text-[#4484A6] leading-8 capitalize'>
                I am ready to collaborate, tackle exciting new web projects, and continue growing
                as a developer.
            </p>
        </div>
    )
}

export default About