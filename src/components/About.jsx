import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaLaptopCode,
  FaMobileAlt,
  FaCode,
} from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.14),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/60 bg-cyan-400/10 px-6 py-2 text-sm font-bold uppercase tracking-wider text-cyan-300">
            ✦ Who Am I
          </span>

          <h2 className="mt-6 text-5xl font-black md:text-6xl">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Passionate about building scalable web and mobile applications with
            clean code and modern technologies.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-cyan-400" />
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl"
          >
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-4xl text-cyan-400">
              <FaUserGraduate />
            </div>

            <p className="leading-9 text-slate-300">
              I am{" "}
              <span className="font-semibold text-cyan-400">
                Yaksh Makwana
              </span>
              , currently pursuing{" "}
              <span className="font-semibold text-cyan-400">
                Master of Computer Applications (MCA)
              </span>
              . I enjoy creating modern mobile and web applications that are
              fast, responsive, and user-friendly.
            </p>

            <p className="mt-6 leading-9 text-slate-300">
              My expertise includes{" "}
              <span className="font-semibold text-cyan-400">
                Flutter, Dart, Python, Django, Firebase, REST APIs, MySQL,
                Git, GitHub, React and Tailwind CSS.
              </span>
            </p>

            <p className="mt-6 leading-9 text-slate-300">
              I love solving real-world problems through technology and
              continuously improving my skills by learning new frameworks and
              tools.
            </p>

            <p className="mt-6 leading-9 text-slate-300">
              My goal is to become a professional{" "}
              <span className="font-semibold text-cyan-400">
                Full Stack Python Developer & Flutter Developer
              </span>
              , building impactful software solutions.
            </p>
          </motion.div>

          {/* Right Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="grid gap-6"
          >
            <div className="rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-7 shadow-xl backdrop-blur-xl transition hover:border-cyan-400">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl text-cyan-400">
                <FaLaptopCode />
              </div>

              <h3 className="text-2xl font-bold">Web Development</h3>

              <p className="mt-3 text-slate-400 leading-8">
                Building responsive and scalable web applications using React,
                Tailwind CSS, Django, REST APIs and modern technologies.
              </p>
            </div>

            <div className="rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-7 shadow-xl backdrop-blur-xl transition hover:border-cyan-400">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl text-cyan-400">
                <FaMobileAlt />
              </div>

              <h3 className="text-2xl font-bold">Mobile Development</h3>

              <p className="mt-3 text-slate-400 leading-8">
                Creating cross-platform Flutter applications with Firebase,
                clean architecture, state management and REST API integration.
              </p>
            </div>

            <div className="rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-7 shadow-xl backdrop-blur-xl transition hover:border-cyan-400">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-400/10 text-2xl text-cyan-400">
                <FaCode />
              </div>

              <h3 className="text-2xl font-bold">Problem Solving</h3>

              <p className="mt-3 text-slate-400 leading-8">
                Passionate about writing clean, maintainable code and developing
                software solutions that provide great user experiences.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;