import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

const certificates = [
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "Certificate",
    link: "https://drive.google.com/file/d/1lsv36FBWXxwpDXvia6R720lpPDc8V2K_/view?usp=sharing",
  },
  {
    title: "Database Management Essentials",
    issuer: "Certificate",
    link: "https://drive.google.com/file/d/1ZXkOSKitbEnMkF4z33BtSUpiRNdUefGr/view?usp=sharing",
  },
];

function Certificates() {
  return (
    <section id="certificates" className="bg-slate-950 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {certificates.map((certificate) => (
            <div
              key={certificate.title}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500 transition duration-300"
            >
              <FaCertificate className="text-4xl text-blue-400 mb-5" />

              <h3 className="text-xl font-bold">
                {certificate.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {certificate.issuer}
              </p>

              <a
                href={certificate.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-6 text-blue-400 hover:text-blue-300"
              >
                View Certificate
                <FaExternalLinkAlt />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certificates;