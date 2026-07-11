import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="bg-slate-900 text-white py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-6">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-10">
          I'm currently looking for internship and full-time opportunities.
          Feel free to connect with me.
        </p>

        <div className="flex flex-col gap-6">

          {/* Email */}
          <a
            href="mailto:YOUR_EMAIL@gmail.com"
            className="flex items-center justify-center gap-3 text-lg hover:text-blue-400 transition"
          >
            <FaEnvelope />
            surajdhoundiyal344@gmail.com
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/surajdhoundiyal344-ops"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 text-lg hover:text-blue-400 transition"
          >
            <FaGithub />
            github.com/surajdhoundiyal344-ops
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/suraj-dhoundiyal-4991b32a1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 text-lg hover:text-blue-400 transition"
          >
            <FaLinkedin />
            linkedin.com/in/suraj-dhoundiyal-4991b32a1
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;