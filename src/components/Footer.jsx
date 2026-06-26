import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-cyan-500/20 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-8">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-between gap-6 md:flex-row"
        >
          {/* Left */}

          <div>
            <h2 className="text-3xl font-black text-white">
              Yaksh
              <span className="text-cyan-400">.</span>
            </h2>

            <p className="mt-2 text-slate-400">
              Python Developer • Flutter Developer • Full Stack Developer
            </p>
          </div>

          {/* Social */}

          <div className="flex gap-5">
            <a
              href="https://www.linkedin.com/in/yaksh-makwana-b608b8250"
              target="_blank"
              rel="noreferrer"
              className="text-2xl text-slate-400 transition hover:text-[#0A66C2]"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/YAKSHMAKWANA"
              target="_blank"
              rel="noreferrer"
              className="text-2xl text-slate-400 transition hover:text-white"
            >
              <FaGithub />
            </a>

            <a
              href="mailto:Yakshmakwana337@gmail.com"
              className="text-2xl text-slate-400 transition hover:text-cyan-400"
            >
              <FaEnvelope />
            </a>
          </div>
        </motion.div>

        <div className="mt-8 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Yaksh Makwana. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;