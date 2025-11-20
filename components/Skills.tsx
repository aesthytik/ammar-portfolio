export default function Skills() {
  const skillCategories = [
    {
      category: "Programming & Analytics",
      skills: ["Python", "MATLAB", "SQL", "Google Analytics", "Tableau", "PowerBI"],
    },
    {
      category: "Digital Marketing & Tools",
      skills: ["SEO", "SEMrush", "Ahrefs", "Google Keyword Planner", "MS Office", "MS Excel"],
    },
    {
      category: "Languages",
      skills: ["English (Fluent)", "Hindi (Native)", "Arabic (Conversational)"],
    },
    {
      category: "Business & Leadership",
      skills: ["Project Management", "Strategic Planning", "Inventory Management", "Stakeholder Coordination", "Public Speaking", "Cross-Cultural Collaboration"],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-12">
          Skills
        </h2>
        <div className="space-y-10">
          {skillCategories.map((category, index) => (
            <div key={index}>
              <h3 className="text-2xl font-bold text-black dark:text-white mb-6">
                {category.category}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {category.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-4 border-2 border-black dark:border-white text-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
                  >
                    <span className="font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
