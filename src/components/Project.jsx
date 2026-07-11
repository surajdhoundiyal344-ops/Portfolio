import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Employee Management System",
    description:
      "A Java-based desktop application to manage employee records, including adding, updating, deleting, and searching employee details with database integration.",
    tech: "Java • MySQL • Swing",
    github: "https://github.com/surajdhoundiyal344-ops",
    live: "#",
  },
  {
    title: "Student Management System",
    description:
      "A Java-based desktop application to manage student records, including adding, updating, deleting, and searching student details with database integration.",
    tech: "Java • MySQL • Swing",
    github: "https://github.com/surajdhoundiyal344-ops",
    live: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-slate-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-blue-500 transition duration-300"
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-5">
                {project.description}
              </p>

              <p className="text-blue-400 mb-6">
                {project.tech}
              </p>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 border border-white px-5 py-2 rounded-lg hover:bg-white hover:text-black"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;