import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaBuilding,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaLaptopCode,
} from "react-icons/fa";

const experiences = [
  {
    company: "DUS INFOTECH",
    role: "Python Developer Intern",
    duration: "Jan 2025 - Apr 2025",
    location: "Vadodara",
    icon: <FaBriefcase />,
    description:
      "Worked on Python development, database management, debugging, and web application development while collaborating with the development team.",
    skills: [
      "Python Development",
      "Database Management",
      "Debugging",
      "Web Applications",
    ],
  },
  {
    company: "MAMO TECHNOLABS LLP",
    role: "Python Developer Intern",
    duration: "Dec 2024 - Mar 2025",
    location: "Vadodara",
    icon: <FaBriefcase />,
    description:
      "Built Python-based applications, improved coding skills, worked on frontend integration, and gained practical software development experience.",
    skills: [
      "Python",
      "Frontend Integration",
      "Software Development",
      "Problem Solving",
    ],
  },
  {
    company: "TrivNest Application",
    role: "Flutter Developer",
    duration: "Current Project",
    location: "Ahmedabad",
    icon: <FaLaptopCode />,
    description:
      "Developing a Flutter-based PG Management Platform with Firebase integration, owner dashboard, booking features, and Razorpay payment integration.",
    skills: [
      "PG Management Platform",
      "Firebase Integration",
      "Owner Dashboard",
      "Razorpay Integration",
    ],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.14),transparent_35%)]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/60 bg-cyan-400/10 px-6 py-2 text-sm font-bold uppercase tracking-wider text-cyan-300">
            ✦ Career Journey
          </span>

          <h2 className="mt-6 text-5xl font-black md:text-6xl">
            Work{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            My internship experiences and project work that strengthened my
            technical and professional skills.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-cyan-400" />
        </motion.div>

        <div className="relative border-l-4 border-cyan-500/40 pl-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              className="relative mb-12 last:mb-0"
            >
              <div className="absolute -left-[52px] top-5 flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-950 bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/40">
                {exp.icon}
              </div>

              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h3 className="text-3xl font-bold text-cyan-300">
                      {exp.company}
                    </h3>

                    <p className="mt-3 text-xl font-semibold text-white">
                      {exp.role}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
                      <FaCalendarAlt />
                      {exp.duration}
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-300">
                      <FaMapMarkerAlt />
                      {exp.location}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 text-cyan-400">
                  <FaBuilding />
                  <span>
                    {exp.company === "TrivNest Application"
                      ? "Current Project"
                      : "Internship Experience"}
                  </span>
                </div>

                <p className="mt-6 leading-8 text-slate-400">
                  {exp.description}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {exp.skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-3"
                    >
                      <FaCheckCircle className="text-cyan-400" />
                      <span className="text-sm text-slate-300">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;