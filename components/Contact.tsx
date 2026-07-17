"use client";

import { useState } from "react";
import { MdEmail } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  const [result, setResult] = useState("");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setResult("Sending...");

    const formData = new FormData(event.currentTarget);

    formData.append(
      "access_key",
      "ef749004-5834-4b53-8d9e-0581ba9a502e"
    );

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("✅ Message Sent Successfully!");
      event.currentTarget.reset();
    } else {
      setResult("❌ Failed to send message.");
    }
  };

  return (
    <section
      id="contact"
      className="bg-slate-900 text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Contact Me
        </h2>

        <p className="text-center text-blue-400 mt-3">
          Let's work together
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-16">

          {/* Left */}

          <div className="space-y-8">

            <div className="bg-slate-800 p-6 rounded-xl flex items-center gap-5">
              <MdEmail className="text-4xl text-blue-500" />
              <div>
                <h3 className="text-xl font-semibold">Email</h3>
                <p className="text-gray-400">
                  usharanireddymanjunatha@gmail.com
                </p>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl flex items-center gap-5">
              <IoCall className="text-4xl text-blue-500" />
              <div>
                <h3 className="text-xl font-semibold">Phone</h3>
                <p className="text-gray-400">
                  +91 8296417889
                </p>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl flex items-center gap-5">
              <FaLinkedin className="text-4xl text-blue-500" />
              <div>
                <h3 className="text-xl font-semibold">LinkedIn</h3>

                <a
                  href="https://www.linkedin.com/in/usha-rani-b-m-826a792a7/"
                  target="_blank"
                  className="text-blue-400 hover:underline"
                >
                  Visit Profile
                </a>

              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl flex items-center gap-5">
              <FaGithub className="text-4xl text-blue-500" />
              <div>
                <h3 className="text-xl font-semibold">GitHub</h3>

                <a
                  href="https://github.com/Usharani23-03"
                  target="_blank"
                  className="text-blue-400 hover:underline"
                >
                  Visit Repository
                </a>

              </div>
            </div>

          </div>

          {/* Right */}

          <div className="bg-slate-800 rounded-2xl p-8">

            <h3 className="text-3xl font-bold mb-6">
              Send a Message
            </h3>

            <form onSubmit={onSubmit} className="space-y-5">

              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full p-4 rounded-lg bg-slate-700 outline-none"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="Your Email"
                className="w-full p-4 rounded-lg bg-slate-700 outline-none"
              />

              <textarea
                name="message"
                required
                rows={6}
                placeholder="Your Message"
                className="w-full p-4 rounded-lg bg-slate-700 outline-none"
              />

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-lg text-lg font-semibold transition"
              >
                Send Message
              </button>

            </form>

            <p className="mt-6 text-center text-blue-400">
              {result}
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}