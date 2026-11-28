import {
  FaCode,
  FaDatabase,
  FaFilter,
  FaLayerGroup,
  FaLock,
  FaNodeJs,
  FaReact,
  FaSearch,
  FaServer,
} from "react-icons/fa";
import {
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
} from "react-icons/si";

const skillGroups = [
  {
    category: "Frontend",
    title: "UI Engineering & Modern Frameworks",
    accent: "text-cyan-400",
    borderHover: "hover:border-cyan-400/40",
    Icon: FaReact,
    description:
      "Building responsive, accessible interfaces with clean layouts, reusable components, and smooth interactions across phone and desktop screens.",
    items: [
      { label: "HTML5", Icon: SiHtml5 },
      { label: "CSS3", Icon: SiCss },
      { label: "Tailwind CSS", Icon: SiTailwindcss },
      { label: "JavaScript (ES6+)", Icon: SiJavascript },
      { label: "React.js", Icon: FaReact },
      { label: "Next.js", Icon: SiNextdotjs },
    ],
  },
  {
    category: "Backend & Data",
    title: "Node.js, Express & MongoDB Atlas",
    accent: "text-emerald-400",
    borderHover: "hover:border-emerald-400/40",
    Icon: FaServer,
    description:
      "Designing RESTful server endpoints with Express, structuring data models, and persisting application data reliably in MongoDB and MongoDB Atlas.",
    items: [
      { label: "Node.js", Icon: FaNodeJs },
      { label: "Express.js", Icon: SiExpress },
      { label: "MongoDB", Icon: SiMongodb },
      { label: "MongoDB Atlas", Icon: FaDatabase },
    ],
  },
];

const backendCapabilities = [
  {
    title: "CRUD & REST API Architecture",
    Icon: FaCode,
    accent: "text-cyan-400",
    badgeBg: "bg-cyan-400/10",
    description:
      "Structured Express routes and controllers to Create, Read, Update, and Delete records cleanly with validation and clear JSON responses.",
  },
  {
    title: "Authentication & Access Control",
    Icon: FaLock,
    accent: "text-amber-400",
    badgeBg: "bg-amber-400/10",
    description:
      "Implemented login and signup flows with protected routes and ownership checks so users only view and manage authorized data.",
  },
  {
    title: "Search, Filtering & Cloud Storage",
    Icon: FaSearch,
    accent: "text-emerald-400",
    badgeBg: "bg-emerald-400/10",
    description:
      "Built query-driven search and status/category filtering backed by MongoDB Atlas collections for fast, organized data retrieval.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#0d1322]/70 px-6 py-24 text-slate-100"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            About &amp; Experience
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            From Pixel-Clean UIs to{" "}
            <span className="text-cyan-400">Full-Stack Systems</span>
          </h2>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            I&apos;m a Full-Stack Web Developer focused on building fast,
            easy-to-use web applications end to end. Alongside crafting
            responsive React and Next.js frontends, I build backend APIs with
            Node.js and Express and manage persistent cloud data with MongoDB
            and MongoDB Atlas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {skillGroups.map((group) => {
            const GroupIcon = group.Icon;
            return (
              <div
                key={group.category}
                className={`flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#111827]/90 p-7 shadow-xl transition duration-300 ${group.borderHover}`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                      <GroupIcon className={`text-lg ${group.accent}`} />
                    </span>
                    <div>
                      <p className={`font-mono text-xs font-semibold uppercase tracking-wider ${group.accent}`}>
                        {group.category}
                      </p>
                      <h3 className="text-xl font-bold text-white">
                        {group.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map(({ label, Icon }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#090d16] px-3 py-1.5 text-xs font-medium text-slate-200 sm:text-sm"
                    >
                      <Icon className={`text-sm ${group.accent}`} />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <h3 className="flex items-center gap-2.5 text-2xl font-bold text-white">
              <FaLayerGroup className="text-amber-400" />
              Backend &amp; Full-Stack Features I Build
            </h3>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
              <FaFilter className="text-cyan-400" />
              Production-focused workflows
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {backendCapabilities.map((item) => {
              const CapIcon = item.Icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#111827]/80 p-6 transition duration-300 hover:border-white/25"
                >
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${item.badgeBg} ${item.accent}`}
                  >
                    <CapIcon className="text-lg" />
                  </div>
                  <h4 className="text-lg font-bold text-white">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
