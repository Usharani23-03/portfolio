"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-32 px-8"
    >
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-5xl font-bold text-center">
          About Me
        </h2>

        <p className="text-center text-blue-400 mt-3">
          Who I Am
        </p>

        <div className="grid md:grid-cols-2 gap-16 mt-20">

          <div>

            <h3 className="text-3xl font-semibold mb-8">
              Passionate AI Developer
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              I'm Usha Rani B M, a Computer Science Engineering student
              passionate about Artificial Intelligence, Machine Learning,
              Blockchain and Full Stack Development.

              <br /><br />

              I enjoy solving real-world problems through software,
              participating in hackathons, and continuously learning
              emerging technologies.

              <br /><br />

              My goal is to build innovative AI products that create
              meaningful impact.
            </p>

          </div>

          <div className="grid grid-cols-2 gap-6">

            {[
              ["8.7", "CGPA"],
              ["3+", "Projects"],
              ["AI", "Machine Learning"],
              ["2025", "Hackathon"],
            ].map(([value, title], index) => (

              <motion.div
                key={index}
                whileHover={{ scale: 1.08 }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-8 text-center"
              >
                <h1 className="text-5xl font-bold text-blue-400">
                  {value}
                </h1>

                <p className="mt-4 text-gray-300">
                  {title}
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </motion.div>
    </section>
  );
}