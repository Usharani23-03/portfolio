export default function Projects() {
  const projects = [
    {
      title: "Sign Language Detection System",
      description:
        "A real-time gesture recognition system that translates sign language into text using OpenCV and Machine Learning.",
      tech: ["Python", "OpenCV", "Machine Learning"],
    },
    {
      title: "Fire Detection Alarming System",
      description:
        "An IoT-based fire detection system with real-time alerts using Firebase, OpenCV, and Python.",
      tech: ["Python", "Firebase", "OpenCV", "IoT"],
    },
    {
      title: "Blockchain Credential Verification",
      description:
        "A decentralized academic credential verification platform built using Next.js and Hyperledger Fabric to securely verify certificates.",
      tech: ["Next.js", "Blockchain", "Hyperledger Fabric"],
    },
  ];

  return (
    <section
      id="projects"
      className="bg-slate-950 text-white py-28 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Featured Projects
        </h2>

        <p className="text-center text-blue-400 mt-3">
          Some of my recent work
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-800 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Project Header */}
              <div className="h-48 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-center px-6">
                  {project.title}
                </h3>
              </div>

              {/* Project Content */}
              <div className="p-6">

                <p className="text-gray-400 leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="bg-blue-600/20 text-blue-300 border border-blue-500 px-3 py-1 rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}