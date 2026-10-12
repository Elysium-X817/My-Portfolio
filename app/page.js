import Image from "next/image";
import Me from '../public/images/talha.jpg'
import About from "./about/page";
import Contact from "./contact/page";
import Project from "./projects/page";

export default function Home() {
  return (
    <main className='w-full'>
      <div className="flex flex-col min-h-screen w-full bg-gradient-to-r from-[#242424] to-[#3F3F3F]/40 backdrop-blur-sm">
        <div className="flex justify-around my-50 items-center">
          <div className="flex flex-col gap-6">
            <h1 className="text-orange-800 text-4xl leading-14">Hello, <br /><span className="text-cyan-300 text-6xl font-bold">I'm Talha</span></h1>
            <span>
              <p className='text-indigo-500 text-4xl font-mono leading-15'>I'm a <span className="text-orange-500 font-bold">Web-Developer.</span></p>
              <p className='text-[#4484A6] font-[700] text-xl capitalize'>I build fast, responsive, and user-friendly websites. I enjoy <br />turning creative ideas into real web applications using modern<br />web technologies, bringing clean design and smooth<br />functionality together.</p>
            </span>
          </div>
          <Image src={Me} alt="hello" className="h-50 w-50 rounded-full shadow-[0px_0px_30px_#000000]" />
        </div>
      </div>
      <About />
      <Project />
      <Contact />
    </main>
  );
}