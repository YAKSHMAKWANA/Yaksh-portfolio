import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaUser,
  FaHeading,
  FaCommentDots,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";

const contactInfo = [
  {
    label: "Email",
    value: "Yakshmakwana337@gmail.com",
    href: "mailto:Yakshmakwana337@gmail.com",
    icon: <FaEnvelope />,
  },
  {
    label: "Phone",
    value: "+91 6351560500",
    href: "tel:+916351560500",
    icon: <FaPhoneAlt />,
  },
  {
    label: "Location",
    value: "Ahmedabad, Gujarat",
    href: null,
    icon: <FaMapMarkerAlt />,
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    text: "Connect professionally",
    href: "https://www.linkedin.com/in/yaksh-makwana-b608b8250",
    icon: <FaLinkedin className="text-[#0A66C2]" />,
  },
  {
    name: "GitHub",
    text: "Explore my repositories",
    href: "https://github.com/YAKSHMAKWANA",
    icon: <FaGithub className="text-white" />,
  },
];

function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    emailjs
      .sendForm(
        "service_shr3ozm",
        "template_9ii1o3q",
        form.current,
        "oupyofB5nnR8Mdq7Y"
      )
      .then(
        () => {
          setStatus({
            type: "success",
            message: "Message sent successfully 🚀",
          });
          form.current.reset();
        },
        (error) => {
          setStatus({
            type: "error",
            message: error?.text || "Failed to send message. Try again.",
          });
        }
      )
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.14),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/60 bg-cyan-400/10 px-6 py-2 text-sm font-bold uppercase tracking-wider text-cyan-300">
            ✦ Let's Connect
          </span>

          <h2 className="mt-6 text-5xl font-black md:text-6xl">
            Contact{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Feel free to reach out for internships, freelance work,
            collaborations, or any exciting opportunities.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-cyan-400" />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl"
          >
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-3xl text-cyan-400">
                <FaPaperPlane />
              </div>

              <div>
                <h3 className="text-3xl font-bold">Get In Touch</h3>
                <p className="text-slate-400">
                  I'm always open to new opportunities.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {contactInfo.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group flex items-center gap-5 rounded-2xl border border-slate-700 bg-slate-800/50 p-5 transition hover:border-cyan-400"
                  >
                    <span className="text-2xl text-cyan-400">{item.icon}</span>
                    <div>
                      <p className="text-sm text-slate-400">{item.label}</p>
                      <p className="group-hover:text-cyan-300">{item.value}</p>
                    </div>
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="flex items-center gap-5 rounded-2xl border border-slate-700 bg-slate-800/50 p-5"
                  >
                    <span className="text-2xl text-cyan-400">{item.icon}</span>
                    <div>
                      <p className="text-sm text-slate-400">{item.label}</p>
                      <p>{item.value}</p>
                    </div>
                  </div>
                )
              )}
            </div>
                        <div className="mt-8 rounded-2xl border border-cyan-500/20 bg-cyan-400/10 p-6 text-center">
              <h4 className="text-xl font-bold text-cyan-300">
                Available for Work
              </h4>

              <p className="mt-2 text-slate-300">
                Open to internships, freelance projects and full-time
                opportunities.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 rounded-2xl border border-slate-700 bg-slate-800/50 p-5 transition hover:border-cyan-400"
                >
                  <span className="text-3xl">{item.icon}</span>

                  <div>
                    <p className="font-semibold group-hover:text-cyan-300">
                      {item.name}
                    </p>
                    <p className="text-sm text-slate-400">{item.text}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-cyan-500/20 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl"
          >
            <h3 className="mb-8 text-3xl font-bold">Send Message</h3>

            {status && (
              <div
                className={`mb-6 flex items-center gap-3 rounded-2xl border px-5 py-4 text-sm font-semibold ${
                  status.type === "success"
                    ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-300"
                    : "border-red-400/40 bg-red-500/10 text-red-300"
                }`}
              >
                {status.type === "success" ? (
                  <FaCheckCircle />
                ) : (
                  <FaExclamationCircle />
                )}
                {status.message}
              </div>
            )}

            <div className="relative">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />
              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-800/70 py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div className="relative mt-5">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />
              <input
                type="email"
                name="from_email"
                placeholder="Your Email"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-800/70 py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div className="relative mt-5">
              <FaHeading className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
                className="w-full rounded-xl border border-slate-700 bg-slate-800/70 py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <div className="relative mt-5">
              <FaCommentDots className="absolute left-4 top-5 text-cyan-400" />
              <textarea
                name="message"
                rows="6"
                placeholder="Your Message"
                required
                className="w-full resize-none rounded-xl border border-slate-700 bg-slate-800/70 p-4 pl-12 text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-4 font-black text-slate-950 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaPaperPlane />
              {loading ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;