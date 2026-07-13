export default function Skills() {
  const skillCategories = [
    {
      title: "Programming",
      skills: ["Python", "Java", "JavaScript", "HTML", "CSS"],
    },
    {
      title: "AI & Machine Learning",
      skills: ["Machine Learning", "Deep Learning", "OpenCV"],
    },
    {
      title: "Backend & Database",
      skills: ["Flask", "MySQL"],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code"],
    },
    {
      title: "Soft Skills",
      skills: [
        "Communication",
        "Problem Solving",
        "Leadership",
        "Teamwork",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="bg-slate-900 text-white py-28 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Skills
        </h2>

        <p className="text-center text-blue-400 mt-3">
          Technologies I work with
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-6 shadow-lg hover:scale-105 hover:border hover:border-blue-500 transition duration-300"
            >
              <h3 className="text-2xl font-semibold text-blue-400 mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-slate-700 px-4 py-2 rounded-full text-sm hover:bg-blue-600 transition"
                  >
                    {skill}
                  </span>
                ))}

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}