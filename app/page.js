import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight,
  FaNodeJs,
  FaReact,
  FaServer,
} from "react-icons/fa";
import {
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
} from "react-icons/si";
import Me from "../public/images/talha.jpg";
import About from "./about/page";
import Contact from "./contact/page";
import Project from "./projects/page";

const stackBadges = [
  { name: "Next.js", Icon: SiNextdotjs, color: "text-white" },
  { name: "React", Icon: FaReact, color: "text-cyan-400" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "text-sky-400" },
  { name: "Node.js", Icon: FaNodeJs, color: "text-emerald-400" },
  { name: "Express", Icon: SiExpress, color: "text-slate-200" },
  { name: "MongoDB", Icon: SiMongodb, color: "text-green-400" },
];

export default function Home() {
  return (
    <main className="w-full text-slate-100">
      <section className="relative overflow-hidden px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-14 md:flex-row">
          <div className="flex max-w-2xl flex-col gap-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 self-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-300 md:self-start">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Full-Stack Web Developer • Frontend &amp; Backend
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.1]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                Talha Sagheer
              </span>
            </h1>

            <p className="font-mono text-lg font-medium text-amber-300 sm:text-xl">
              Crafting responsive interfaces &amp; scalable Node.js backends.
            </p>

            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              I build complete web applications from end to end—combining clean,
              accessible React and Next.js interfaces with Node.js and Express
              APIs backed by MongoDB Atlas, complete with CRUD workflows,
              authentication, and fast search and filtering.
            </p>

            <div className="mt-1 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-200 hover:bg-cyan-300 sm:text-base"
              >
                View My Work
                <FaArrowRight className="text-xs" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-cyan-300 sm:text-base"
              >
                Contact Me
              </Link>
            </div>

            <div className="pt-4">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
                Core Full-Stack Toolkit
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                {stackBadges.map(({ name, Icon, color }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111827]/90 px-3 py-1.5 text-xs font-medium text-slate-200 sm:text-sm"
                  >
                    <Icon className={`text-sm ${color}`} />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative flex flex-col items-center">
            <div className="group relative">
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-cyan-500 via-teal-400 to-amber-400 opacity-45 blur-lg transition duration-500 group-hover:opacity-80" />
              <Image
                src={Me}
                alt="Talha Sagheer"
                priority
                className="relative h-56 w-56 rounded-full border-2 border-cyan-400/40 object-cover shadow-2xl sm:h-72 sm:w-72"
              />
            </div>

            <div className="relative -mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111827]/95 px-4 py-3 shadow-xl backdrop-blur-md">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-400">
                <FaServer className="text-base" />
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-white">
                  Frontend + Backend Ready
                </p>
                <p className="font-mono text-[11px] text-slate-400">
                  REST APIs • Auth • CRUD • Atlas
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <About />
      <Project />
      <Contact />
    </main>
  );
}
