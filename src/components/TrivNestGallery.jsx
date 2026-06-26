import { useState } from "react";
import { motion } from "framer-motion";
import { FaExpandAlt, FaTimes } from "react-icons/fa";

const screenshots = [
  { image: "/screenshots/trivnest-home.jpeg", title: "User Dashboard" },
  { image: "/screenshots/trivnest-room.jpeg", title: "Room Management" },
  { image: "/screenshots/trivnest-owner.jpeg", title: "Owner Dashboard" },
  { image: "/screenshots/trivnest-register.jpeg", title: "Authentication System" },
];

function TrivNestGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white">
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex rounded-full border border-cyan-400/50 bg-cyan-400/10 px-6 py-2 text-sm font-semibold text-cyan-300">
            ✦ App Screens
          </span>

          <h2 className="mt-6 text-5xl font-black">
            TrivNest{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Gallery
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Screenshots from my Flutter based PG Management Application.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {screenshots.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelected(item)}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-cyan-500/20 bg-slate-900 shadow-xl transition hover:border-cyan-400"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[550px] w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/40">
                  <FaExpandAlt className="scale-0 text-3xl text-white transition group-hover:scale-100" />
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-center text-xl font-semibold">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {selected && (
          <div
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-5"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute right-6 top-6 text-3xl text-white hover:text-cyan-400"
            >
              <FaTimes />
            </button>

            <img
              src={selected.image}
              alt={selected.title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[95vw] rounded-3xl object-contain shadow-2xl"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default TrivNestGallery;