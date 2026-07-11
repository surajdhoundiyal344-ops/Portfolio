import {
  FaJava,
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMysql,
  SiTailwindcss,
} from "react-icons/si";

const skills = [
  { name: "Java", icon: <FaJava size={45} className="text-orange-500" /> },
  { name: "Python", icon: <FaPython size={45} className="text-yellow-400" /> },
  { name: "React", icon: <FaReact size={45} className="text-cyan-400" /> },
  { name: "JavaScript", icon: <SiJavascript size={45} className="text-yellow-300" /> },
  { name: "HTML", icon: <FaHtml5 size={45} className="text-orange-600" /> },
  { name: "CSS", icon: <FaCss3Alt size={45} className="text-blue-500" /> },
  { name: "Tailwind", icon: <SiTailwindcss size={45} className="text-cyan-300" /> },
  { name: "MySQL", icon: <SiMysql size={45} className="text-blue-400" /> },
  { name: "Git", icon: <FaGitAlt size={45} className="text-red-500" /> },
  { name: "GitHub", icon: <FaGithub size={45} className="text-white" /> },
];

function Skills() {
  return (
    <section id="skills" className="bg-slate-950 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          My Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-900 rounded-2xl p-6 flex flex-col items-center hover:scale-105 transition duration-300 border border-slate-800"
            >
              {skill.icon}
              <p className="mt-4 font-semibold">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;