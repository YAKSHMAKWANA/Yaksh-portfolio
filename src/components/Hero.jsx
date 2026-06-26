import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
  FaCode,
  FaMobileAlt,
  FaLaptopCode,
} from "react-icons/fa";

const stats = [
  {
    number: "10+",
    title: "Technologies",
    icon: <FaCode />,
  },
  {
    number: "5+",
    title: "Projects",
    icon: <FaLaptopCode />,
  },
  {
    number: "2",
    title: "Internships",
    icon: <FaMobileAlt />,
  },
];

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-slate-950 text-white"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.14),transparent_35%)]" />

      {/* Grid */}

      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-28">

        <div className="grid w-full items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}

            {/* <div className="inline-flex items-center rounded-full border border-cyan-400/50 bg-cyan-400/10 px-5 py-2 text-sm font-semibold text-cyan-300">
              🚀 Available for Internship
            </div> */}

            {/* Hello */}

            <p className="mt-8 text-xl text-slate-300">
              Hello, I'm
            </p>

            {/* Name */}

            <h1 className="mt-2 text-6xl font-black leading-tight md:text-7xl">
              Yaksh{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Makwana
              </span>
            </h1>

            {/* Typewriter */}

            <h2 className="mt-6 text-3xl font-bold text-cyan-400 md:text-4xl">
              <Typewriter
                words={[
                  "MCA Student",
                  "Flutter Developer",
                  "Python Developer",
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={45}
                delaySpeed={1500}
              />
            </h2>

            {/* Description */}

            <p className="mt-8 max-w-2xl text-lg leading-9 text-slate-400">
              Passionate Flutter & Python Developer currently pursuing
              Master of Computer Applications (MCA). I love building
              beautiful mobile apps, scalable web applications and modern
              software solutions using Flutter, Django, Firebase, React
              and Tailwind CSS.
            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-5">

              <a
                href="/Yaksh_Makwana_Resume.pdf"
                download
                className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 font-bold text-slate-950 transition hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/30"
              >
                <FaDownload />
                Download Resume
              </a>

              <a
                href="#contact"
                className="flex items-center gap-3 rounded-xl border border-cyan-400 px-8 py-4 font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
              >
                Contact Me
                <FaArrowRight />
              </a>

            </div>

            {/* Social */}

            <div className="mt-10 flex gap-5">

              <a
                href="https://www.linkedin.com/in/yaksh-makwana-b608b8250"
                target="_blank"
                rel="noreferrer"
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 transition hover:border-cyan-400 hover:-translate-y-1"
              >
                <FaLinkedin className="text-2xl text-[#0A66C2]" />
              </a>

              <a
                href="https://github.com/YAKSHMAKWANA"
                target="_blank"
                rel="noreferrer"
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 transition hover:border-cyan-400 hover:-translate-y-1"
              >
                <FaGithub className="text-2xl text-white" />
              </a>

              <a
                href="mailto:Yakshmakwana337@gmail.com"
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 transition hover:border-cyan-400 hover:-translate-y-1"
              >
                <FaEnvelope className="text-2xl text-cyan-400" />
              </a>

            </div>

            {/* Stats */}

            <div className="mt-14 grid grid-cols-3 gap-5">

              {stats.map((item) => (
                <motion.div
                  whileHover={{ y: -6 }}
                  key={item.title}
                  className="rounded-2xl border border-cyan-500/20 bg-slate-900/70 p-5 text-center backdrop-blur-xl"
                >
                  <div className="mb-3 flex justify-center text-2xl text-cyan-400">
                    {item.icon}
                  </div>

                  <h3 className="text-3xl font-black text-cyan-300">
                    {item.number}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {item.title}
                  </p>
                </motion.div>
              ))}

            </div>

          </motion.div>
                    {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            {/* Glow Effects */}

            <div className="absolute h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-[120px]" />

            <div className="absolute h-[300px] w-[300px] rounded-full border border-cyan-400/20 animate-pulse" />

            <div className="absolute h-[420px] w-[420px] rounded-full border border-cyan-400/10" />

            {/* Floating Card */}

            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "easeInOut",
              }}
              className="relative"
            >
              <div className="overflow-hidden rounded-full border-4 border-cyan-400 shadow-[0_0_60px_rgba(34,211,238,0.35)]">
                <img
                  src="/profile.png"
                  alt="Yaksh Makwana"
                  className="h-[360px] w-[360px] object-cover md:h-[430px] md:w-[430px]"
                />
              </div>

              {/* Flutter Badge */}

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                }}
                className="absolute -left-10 top-10 rounded-2xl border border-cyan-400/30 bg-slate-900/90 px-5 py-3 backdrop-blur-xl"
              >
                <h4 className="text-lg font-bold text-cyan-300">
                  Flutter
                </h4>

                <p className="text-sm text-slate-400">
                  Mobile Apps
                </p>
              </motion.div>

              {/* Python Badge */}

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.5,
                }}
                className="absolute -right-10 top-24 rounded-2xl border border-cyan-400/30 bg-slate-900/90 px-5 py-3 backdrop-blur-xl"
              >
                <h4 className="text-lg font-bold text-cyan-300">
                  Python
                </h4>

                <p className="text-sm text-slate-400">
                  Backend
                </p>
              </motion.div>

              {/* React Badge */}

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}
                className="absolute bottom-12 -left-12 rounded-2xl border border-cyan-400/30 bg-slate-900/90 px-5 py-3 backdrop-blur-xl"
              >
                <h4 className="text-lg font-bold text-cyan-300">
                  React
                </h4>

                <p className="text-sm text-slate-400">
                  Frontend
                </p>
              </motion.div>

              {/* Firebase Badge */}

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                }}
                className="absolute -bottom-5 right-0 rounded-2xl border border-cyan-400/30 bg-slate-900/90 px-5 py-3 backdrop-blur-xl"
              >
                <h4 className="text-lg font-bold text-cyan-300">
                  Firebase
                </h4>

                <p className="text-sm text-slate-400">
                  Database
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down */}

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <a
          href="#about"
          className="flex flex-col items-center text-slate-400 hover:text-cyan-400"
        >
          <span className="mb-3 text-sm tracking-widest uppercase">
            Scroll Down
          </span>

          <div className="flex h-12 w-7 justify-center rounded-full border-2 border-cyan-400">
            <div className="mt-2 h-3 w-1 rounded-full bg-cyan-400 animate-bounce" />
          </div>
        </a>
      </motion.div>
    </section>
  );
}

export default Hero;