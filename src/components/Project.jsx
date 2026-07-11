import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "LedgerX Crypto Dashboard",
    description:
      "A modern cryptocurrency dashboard that provides real-time market data, interactive charts, trending coins, and detailed cryptocurrency insights using the CoinGecko API.",
    tech: "React 19 • Vite • Tailwind CSS • Recharts • Lucide Icons • CoinGecko API",
    github: "https://github.com/surajdhoundiyal344-ops/ledgerx-crypto-dashboard",
    live: "https://ledgerx-crypto-dashboard.vercel.app/",
  },
  {
    title: "Employee Management System",
    description:
      "A Java-based desktop application to manage employee records, including adding, updating, deleting, and searching employee details with database integration.",
    tech: "Java • MySQL • Swing",
    github: "https://github.com/surajdhoundiyal344-ops/Employee-Management-System",
    live: "#",
  },
  {
    title: "Student Management System",
    description:
      "A student management application that allows users to manage student records, attendance, and academic information through a user-friendly desktop interface.",
    tech: "Java • MySQL • Swing",
    github: "https://github.com/surajdhoundiyal344-ops/Student-Management-System",
    live: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-slate-950 text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-4">
                {project.description}
              </p>

              <p className="text-sm text-gray-400 mb-6">
                <strong>Tech Stack:</strong> {project.tech}
              </p>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
                >
                  <FaGithub />
                  GitHub
                </a>

                {project.live !== "#" && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;