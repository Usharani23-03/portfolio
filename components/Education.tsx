export default function Education() {
  const education = [
    {
      year: "2023 - Present",
      title: "B.E. Computer Science & Engineering",
      school: "Sir M. Visvesvaraya Institute of Technology",
      score: "CGPA: 8.7",
    },
    {
      year: "2021 - 2023",
      title: "Pre-University Education",
      school: "Alva's PU College",
      score: "93.33%",
    },
    {
      year: "2016 - 2021",
      title: "SSLC",
      school: "Kishora Vidhya Bhavana",
      score: "97.12%",
    },
  ];

  return (
    <section
      id="education"
      className="bg-slate-950 text-white py-28 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Education
        </h2>

        <p className="text-center text-blue-400 mt-3">
          My Academic Journey
        </p>

        <div className="mt-16 space-y-8">

          {education.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition"
            >
              <div className="flex flex-col md:flex-row md:justify-between">

                <div>
                  <h3 className="text-2xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    {item.school}
                  </p>
                </div>

                <div className="mt-4 md:mt-0 text-right">

                  <p className="text-blue-400 font-semibold">
                    {item.year}
                  </p>

                  <p className="text-gray-300 mt-2">
                    {item.score}
                  </p>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}