import Image from "next/image";
import Me from '../public/images/talha.jpg'
import About from "./about/page";
import Contact from "./contact/page";
import Project from "./projects/page";

export default function Home() {
  return (
    <main className="w-full bg-[#121212] text-white">
      <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-[#1e1e24] to-[#121212]">
        <div className="max-w-6xl w-full flex flex-col-reverse md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col gap-6 text-center md:text-left">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">Hello, <br /> <span className="text-cyan-400">I'm Talha</span></h1>
            <div>
              <p className="text-2xl sm:text-3xl font-mono text-orange-400 font-semibold mb-3">I'm a Web Developer.</p>
              <p className="text-gray-300 text-lg max-w-xl leading-relaxed">I build fast, responsive, and user-friendly websites.
                I enjoy turning creative ideas into real web applications using modern web technologies,
                bringing clean design and smooth functionality together.</p>
            </div>
            <div className="flex gap-4 justify-center md:justify-start mt-2">
              <a href='#projects' className='bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold px-6 py-3 rounded-lg transition duration-300'> View My Work </a>
              <a href='#contact' className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 font-semibold px-6 py-3 rounded-lg transition duration-300">Contact Me</a>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-orange-500 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-500"></div>
            <Image src={Me} alt='Talha Sagheer' priority className="relative h-60 w-60 sm:h-72 sm:w-72 rounded-full object-cover shadow-2xl border-2 border-cyan-400/30" />
          </div>
        </div>
      </section>
      <About />
      <Project />
      <Contact />
    </main>
  );
}