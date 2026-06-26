import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaUniversity,
  FaCalendarAlt,
} from "react-icons/fa";

const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institute: "The Maharaja Sayajirao University of Baroda",
    duration: "2022 - 2025",
    description:
      "Built a strong foundation in programming, databases, web development, software engineering, and computer science fundamentals.",
  },
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "GLS University, Ahmedabad",
    duration: "2025 - Present",
    description:
      "Currently pursuing MCA with a focus on Full Stack Development, Flutter, Python, Django, and modern software technologies.",
  },
];

function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.14),transparent_35%)]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/60 bg-cyan-400/10 px-6 py-2 text-sm font-bold uppercase tracking-wider text-cyan-300">
            ✦ Academic Journey
          </span>

          <h2 className="mt-6 text-5xl font-black md:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Education
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            My academic journey that shaped my technical knowledge and
            problem-solving skills.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-cyan-400" />
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l-4 border-cyan-500/40 pl-8">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[52px] top-4 flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-950 bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/40">
                <FaGraduationCap />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <h3 className="text-2xl font-bold">{item.degree}</h3>

                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
                    <FaCalendarAlt />
                    {item.duration}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-3 text-cyan-400">
                  <FaUniversity />
                  <span className="font-medium">{item.institute}</span>
                </div>

                <p className="mt-6 leading-8 text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;