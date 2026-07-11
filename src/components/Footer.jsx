import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">

        <p className="text-gray-400 text-center">
          © 2026 Suraj Dhoundiyal. All Rights Reserved.
        </p>

        <div className="flex items-center gap-6">

          <a
            href="https://github.com/surajdhoundiyal344-ops"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl hover:text-blue-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/suraj-dhoundiyal-4991b32a1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>

        </div>

        <p className="flex items-center gap-2 text-gray-400">
          Made with <FaHeart className="text-red-500" /> using React
        </p>

      </div>
    </footer>
  );
}

export default Footer;