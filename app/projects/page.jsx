import ProjectsGrid from "../components/projects/ProjectsGrid";

const projectData = [
  {
    title: "Nexus-CRM",
    category: "Full-Stack CRM Platform",
    type: "Full-Stack",
    image: "/images/dashboard.png",
    description:
      "Customer relationship management app built end to end with a Node.js and Express REST API and MongoDB Atlas database for tracking leads, clients, and pipeline status.",
    highlights: [
      "Full CRUD workflows",
      "Login, signup & access control",
      "Fast search & status filtering",
    ],
    stack: ["React / Next.js", "Node.js", "Express", "MongoDB Atlas"],
  },
  {
    title: "Full-Stack To-Do App",
    category: "Task & Productivity Web App",
    type: "Full-Stack",
    image: "/images/to-do.png",
    description:
      "Multi-user task manager with persistent cloud storage in MongoDB Atlas, Express API endpoints, and personalized user authentication so every account manages its own tasks.",
    highlights: [
      "Authenticated user sessions",
      "Create, edit & delete tasks",
      "Search & priority filtering",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "MongoDB Atlas"],
  },
  {
    title: "Burger Delivery App",
    category: "Interactive Ordering UI",
    type: "Frontend",
    image: "/images/burger.png",
    description:
      "Responsive food ordering interface with clean menu presentation, custom builder layout, and smooth mobile-friendly browsing.",
    highlights: ["Responsive layout", "Modern menu cards"],
    stack: ["React", "CSS3", "JavaScript"],
  },
  {
    title: "Impact Corporate",
    category: "Business Website",
    type: "Frontend",
    image: "/images/impact.png",
    description:
      "Clean corporate landing experience structured around clear service sections, high readability, and responsive grid spacing.",
    highlights: ["Business landing UI", "Mobile-first grid"],
    stack: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Developer Portfolio",
    category: "Personal Web App",
    type: "Frontend",
    image: "/images/portfolio.png",
    description:
      "Personal showcase built with Next.js App Router and Tailwind CSS to present frontend craft, responsive design, and clear project storytelling.",
    highlights: ["Next.js App Router", "Tailwind CSS"],
    stack: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    title: "Academy Portal",
    category: "Educational Website",
    type: "Frontend",
    image: "/images/business.png",
    description:
      "Structured educational portal UI focused on accessible course navigation, clear typography, and cross-device readability.",
    highlights: ["Clean navigation", "Accessible typography"],
    stack: ["HTML5", "Tailwind CSS", "JavaScript"],
  },
];

const Project = () => {
  return (
    <section
      id="projects"
      className="border-t border-white/10 px-6 py-24 text-slate-100"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Selected Work
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            Full-stack applications powered by Node.js, Express, and MongoDB
            Atlas alongside responsive frontend interfaces.
          </p>
        </div>

        <ProjectsGrid projects={projectData} />
      </div>
    </section>
  );
};

export default Project;
