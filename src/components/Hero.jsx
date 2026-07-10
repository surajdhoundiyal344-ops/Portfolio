import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6 pt-20">
      <div className="text-center max-w-4xl">

        <p className="text-blue-400 text-xl mb-4">
          Hello, I'm
        </p>

        <h1 className="text-6xl md:text-7xl font-extrabold">
          Suraj Dhoundiyal
        </h1>

        <div className="text-2xl md:text-3xl mt-6 text-gray-300 font-semibold">
          <TypeAnimation
            sequence={[
              "Java Developer",
              1500,
              "AI Enthusiast",
              1500,
              "Cyber Security Student",
              1500,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="text-gray-400 mt-8 leading-8 max-w-2xl mx-auto">
          Final Year B.Tech CSE (Cyber Security) student passionate about
          developing modern web applications, AI-powered solutions, and solving
          real-world problems through technology.
        </p>

        <div className="flex justify-center gap-5 mt-10 flex-wrap">

          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl">
            <FaDownload />
            Resume
          </button>

          <a
            href="https://github.com/surajdhoundiyal344-ops"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-gray-500 px-6 py-3 rounded-xl hover:bg-white hover:text-black"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/suraj-dhoundiyal-4991b32a1"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-blue-500 px-6 py-3 rounded-xl hover:bg-blue-600"
          >
            <FaLinkedin />
            LinkedIn
          </a>

        </div>

      </div>
    </section>
  );
}

export default Hero;