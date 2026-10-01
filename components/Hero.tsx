"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white flex items-center pt-24"
    >
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-blue-400 text-xl font-medium">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl lg:text-7xl font-extrabold mt-4 leading-tight">
            Usha Rani B M
          </h1>

          <h2 className="text-3xl text-gray-300 mt-5">
            AI & Full Stack Developer
          </h2>

          <p className="mt-8 text-lg text-gray-400 leading-8 max-w-xl">
            Computer Science Engineering student passionate about
            Artificial Intelligence, Machine Learning, Blockchain,
            and Full Stack Development.
            I love building innovative software that solves
            real-world problems.
          </p>

          <motion.div
            className="flex flex-wrap gap-5 mt-10"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <a
              href="mailto:usharanireddymanjunatha@gmail.com"
              className="rounded-xl bg-blue-600 px-8 py-4 font-semibold hover:bg-blue-700 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-blue-500/50"
            >
              Hire Me
            </a>

            {/*<a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white px-8 py-4 font-semibold hover:bg-white hover:text-black transition-all duration-300"
            >
              Download Resume
            </a>*/}
          </motion.div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="relative">

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-blue-600 blur-3xl opacity-30 animate-pulse"></div>

            <Image
              src="/profile.jpeg"
              alt="Usha Rani B M"
              width={420}
              height={420}
              priority
              className="relative rounded-full border-4 border-blue-500 object-cover shadow-[0_0_60px_rgba(59,130,246,0.5)] hover:scale-105 transition duration-500"
            />

          </div>
        </motion.div>

      </div>
    </section>
  );
}