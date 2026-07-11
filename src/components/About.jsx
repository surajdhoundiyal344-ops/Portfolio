import { motion } from "framer-motion";
import { FaUserGraduate, FaCode, FaLaptopCode } from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-14">
          About Me
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <motion.div
            className="bg-slate-800 p-8 rounded-2xl text-center hover:scale-105 transition"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <FaUserGraduate className="text-5xl text-blue-400 mx-auto mb-5" />

            <h3 className="text-xl font-semibold mb-3">
              Education
            </h3>

            <p className="text-gray-400">
              Final Year B.Tech CSE (Cyber Security) student at DIT University.
            </p>
          </motion.div>

          <motion.div
            className="bg-slate-800 p-8 rounded-2xl text-center hover:scale-105 transition"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <FaCode className="text-5xl text-blue-400 mx-auto mb-5" />

            <h3 className="text-xl font-semibold mb-3">
              Development
            </h3>

            <p className="text-gray-400">
              Passionate about Java, Web Development, AI, and building real-world projects.
            </p>
          </motion.div>

          <motion.div
            className="bg-slate-800 p-8 rounded-2xl text-center hover:scale-105 transition"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <FaLaptopCode className="text-5xl text-blue-400 mx-auto mb-5" />

            <h3 className="text-xl font-semibold mb-3">
              Career Goal
            </h3>

            <p className="text-gray-400">
              Looking for Software Development and AI opportunities to solve impactful problems.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;