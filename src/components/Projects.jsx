import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaRocket,
  FaCode,
  FaDatabase,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaLaptopCode,
  FaMobileAlt,
  FaCheckCircle,
} from "react-icons/fa";

const projects = [
  {
    title: "TrivNest - PG Management Platform",
    category: "Flutter Mobile Application",
    subtitle: "Flutter • Firebase • Firestore • Razorpay",
    description:
      "TrivNest is a complete PG Management and Accommodation platform built for students and working professionals. The application provides room booking, rent management, complaints handling, food menu management, owner dashboard, analytics and admin controls.",
    technologies: ["Flutter", "Firebase", "Firestore", "Razorpay"],
    github: "https://github.com/YAKSHMAKWANA",
    live: "#",
    featured: true,
    icon: <FaMobileAlt />,
    status: "🚀 Play Store Launch Coming Soon",
    features: [
      "User Authentication",
      "Room Booking System",
      "Rent Payment Module",
      "Complaint Management",
      "Food Menu Management",
      "Owner Dashboard",
      "Income & Expense Analytics",
      "WhatsApp Integration",
      "Firebase Backend",
      "Razorpay Integration",
    ],
  },
  {
    title: "Hostel Management System",
    category: "Full Stack Project",
    description:
      "A Python-based hostel management system with student registration, room allocation, fee management, admin controls, and MySQL database integration.",
    technologies: ["Python", "MySQL", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/YAKSHMAKWANA",
    live: "#",
    featured: false,
    icon: <FaDatabase />,
  },
  {
    title: "Movie Streaming Website",
    category: "Web Application",
    description:
      "Responsive movie streaming platform with authentication, search functionality, category filters, modern UI, and MySQL database support.",
    technologies: ["Python", "HTML", "CSS", "JavaScript", "MySQL"],
    github: "https://github.com/YAKSHMAKWANA",
    live: "#",
    featured: false,
    icon: <FaLaptopCode />,
  },
];

const techIcons = {
  Python: <FaPython className="text-[#3776AB]" />,
  MySQL: <FaDatabase className="text-[#4479A1]" />,
  HTML: <FaHtml5 className="text-[#E34F26]" />,
  CSS: <FaCss3Alt className="text-[#1572B6]" />,
  JavaScript: <FaJs className="text-[#F7DF1E]" />,
  Flutter: <FaMobileAlt className="text-[#02569B]" />,
  Firebase: <FaDatabase className="text-[#FFCA28]" />,
  Firestore: <FaDatabase className="text-[#FFCA28]" />,
  Razorpay: <FaCode className="text-[#2B84EA]" />,
};

function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.14),transparent_35%)]" />

      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex rounded-full border border-cyan-400/60 bg-cyan-400/10 px-6 py-2 text-sm font-bold uppercase tracking-wider text-cyan-300">
            ✦ My Work
          </span>

          <h2 className="mt-6 text-5xl font-black md:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            A collection of projects showcasing my development skills and
            problem-solving abilities.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-cyan-400" />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className={`group rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl transition-all hover:border-cyan-400 ${
                project.featured ? "lg:col-span-2" : ""
              }`}
            >
              {project.featured && (
                <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-950">
                  <FaRocket />
                  Featured Project
                </span>
              )}

              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-4xl text-cyan-400">
                {project.icon}
              </div>

              <h3 className="text-3xl font-bold">{project.title}</h3>

              <p className="mt-2 text-cyan-300">{project.category}</p>

              {project.subtitle && (
                <p className="mt-3 font-semibold text-cyan-400">
                  {project.subtitle}
                </p>
              )}

              <p className="mt-6 leading-8 text-slate-400">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2 rounded-xl border border-cyan-500/20 bg-slate-800 px-4 py-2"
                  >
                    <span className="text-lg">{techIcons[tech]}</span>
                    <span className="text-sm font-semibold">{tech}</span>
                  </div>
                ))}
              </div>

              {project.features && (
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-3"
                    >
                      <FaCheckCircle className="shrink-0 text-cyan-400" />
                      <span className="text-sm text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              {project.status && (
                <div className="mt-6">
                  <span className="inline-flex rounded-xl bg-green-500/20 px-4 py-2 font-semibold text-green-400">
                    {project.status}
                  </span>
                </div>
              )}

              <div className="mt-8 flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3 font-bold text-slate-950 transition hover:scale-105"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-3 rounded-xl border border-cyan-400 py-3 font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;