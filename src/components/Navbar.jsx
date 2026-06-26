import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaDownload,
} from "react-icons/fa";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Gallery", href: "#gallery" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 z-50 w-full border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}

        <a href="#home" className="text-3xl font-black text-white">
          Yaksh
          <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
            .
          </span>
        </a>

        {/* Desktop Menu */}

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="relative text-sm font-semibold text-slate-300 transition hover:text-cyan-400 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all hover:after:w-full"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Resume Button */}

        {/* <div className="hidden lg:flex">
          <a
            href="/Yaksh_Makwana_Resume.pdf"
            download
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 font-semibold text-slate-950 transition hover:scale-105"
          >
            <FaDownload />
            Resume
          </a>
        </div> */}

        {/* Mobile Button */}

        <button
          onClick={() => setOpen(!open)}
          className="text-2xl text-cyan-400 lg:hidden"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-slate-800 bg-slate-950 lg:hidden"
        >
          <ul className="space-y-5 px-6 py-8">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-lg text-slate-300 transition hover:text-cyan-400"
                >
                  {link.name}
                </a>
              </li>
            ))}

            <a
              href="/Yaksh_Makwana_Resume.pdf"
              download
              className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-4 font-bold text-slate-950"
            >
              <FaDownload />
              Download Resume
            </a>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}

export default Navbar;