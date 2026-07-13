import { MdEmail } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-900 text-white py-28 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Contact Me
        </h2>

        <p className="text-center text-blue-400 mt-3">
          Let's build something amazing together.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-16">

          {/* Left */}

          <div className="space-y-6">

            <div className="flex items-center gap-4 bg-slate-800 p-5 rounded-xl">
              <MdEmail className="text-blue-400 text-2xl" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-400">
                  usharanireddymanjunatha@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-slate-800 p-5 rounded-xl">
              <IoCall className="text-blue-400 text-2xl" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-400">
                  +91 8296417889
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-slate-800 p-5 rounded-xl">
              <FaLinkedin className="text-blue-400 text-2xl" />
              <div>
                <h3 className="font-semibold">LinkedIn</h3>

                <a
                    href="https://www.linkedin.com/in/usha-rani-b-m-826a792a7/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                >
                    linkedin.com/in/usha-rani-b-m-826a792a7
                </a>
            </div>
        </div>

            <div className="flex items-center gap-4 bg-slate-800 p-5 rounded-xl">
                  <FaGithub className="text-blue-400 text-2xl" />
                <div>
                    <h3 className="font-semibold">GitHub</h3>

                    <a
                        href="https://github.com/Usharani23-03"
                         target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:underline"
                    >
                        github.com/Usharani23-03
                    </a>
                </div>
            </div>

          </div>

          {/* Right */}

          <div className="bg-slate-800 rounded-2xl p-8">

            <h3 className="text-2xl font-semibold mb-6">
              Send a Message
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-lg bg-slate-700 p-4 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-lg bg-slate-700 p-4 outline-none"
              />

              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full rounded-lg bg-slate-700 p-4 outline-none"
              />

              <button
                className="w-full rounded-lg bg-blue-600 py-4 font-semibold hover:bg-blue-700 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}