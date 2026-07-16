import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "AI Resume Analyzer",
    description:
      "An AI-powered Resume Analyzer that evaluates resumes by calculating ATS scores, extracting technical skills, identifying missing skills, and generating intelligent improvement suggestions using Groq LLM. Built with a secure authentication system and deployed on the cloud.",
    tech: "React • FastAPI • Python • MongoDB Atlas • Groq API • JWT • Tailwind CSS • Render • Vercel",
    github: "https://github.com/surajdhoundiyal344-ops/AI-Resume-Analyzer",
    live: "https://ai-resume-analyzer-omega-self.vercel.app/",
  },

  {
    title: "LedgerX Crypto Dashboard",
    description:
      "A modern cryptocurrency dashboard providing real-time market data, interactive charts, trending cryptocurrencies, and detailed coin insights using the CoinGecko API.",
    tech: "React • Vite • Tailwind CSS • Recharts • CoinGecko API",
    github: "https://github.com/surajdhoundiyal344-ops/ledgerx-crypto-dashboard",
    live: "https://ledgerx-crypto-dashboard.vercel.app/",
  },

  {
    title: "Employee Management System",
    description:
      "A desktop application for managing employee records with features like adding, updating, deleting, and searching employee information using a MySQL database.",
    tech: "Java • Swing • MySQL",
    github: "https://github.com/surajdhoundiyal344-ops/Employee-Management-System",
    live: "#",
  },

  {
    title: "Student Management System",
    description:
      "A student management application that enables efficient management of student records, attendance, and academic information through an intuitive desktop interface.",
    tech: "Java • Swing • MySQL",
    github: "https://github.com/surajdhoundiyal344-ops/Student-Management-System",
    live: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-slate-950 text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300 border border-slate-700"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-5 leading-7">
                {project.description}
              </p>

              <p className="text-sm text-gray-400 mb-6">
                <span className="font-semibold text-white">Tech Stack:</span>{" "}
                {project.tech}
              </p>

              <div className="flex gap-4 flex-wrap">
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