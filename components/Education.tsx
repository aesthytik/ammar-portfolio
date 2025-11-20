export default function Education() {
  const education = [
    {
      degree: "MBA",
      status: "Present",
      institution: "Birmingham City University",
      location: "Birmingham, UK",
      period: "September 2024 – September 2025",
      modules: ["Managerial Finance", "Global Marketing Management", "Strategic Management & Leadership"],
      dissertation: "Assess the Supply Chain challenges faced by the chemical Industry in Birmingham, UK",
    },
    {
      degree: "MSc. In Industrial Chemistry",
      status: "Distinction",
      institution: "Aligarh Muslim University",
      location: "India",
      period: "July 2021 – May 2023",
      modules: ["Unit Operations", "Process Control & Safety", "Polymer & Paint Chemistry"],
    },
    {
      degree: "BSc. In Industrial Chemistry",
      status: "Distinction",
      institution: "Aligarh Muslim University",
      location: "India",
      period: "July 2018 – May 2021",
    },
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-12">
          Education
        </h2>
        <div className="space-y-10">
          {education.map((edu, index) => (
            <div key={index} className="border-2 border-black dark:border-white p-6">
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-black dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mt-1">
                    {edu.institution}
                  </p>
                </div>
                <span className="px-4 py-1 bg-black dark:bg-white text-white dark:text-black text-sm font-medium">
                  {edu.status}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
                {edu.period}
              </p>
              {edu.modules && (
                <div className="mb-3">
                  <p className="text-gray-700 dark:text-gray-300 font-medium mb-2">
                    Key Modules:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.modules.map((module, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 border border-black dark:border-white text-sm text-gray-700 dark:text-gray-300"
                      >
                        {module}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {edu.dissertation && (
                <div className="mt-4">
                  <p className="text-gray-700 dark:text-gray-300">
                    <span className="font-medium">Dissertation:</span> {edu.dissertation}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
