export default function Experience() {
  const experiences = [
    {
      title: "SEO & Strategy Intern",
      company: "Arabian Fragrance",
      location: "Birmingham, UK",
      period: "February 2025 - Present",
      description: "Driving digital marketing growth through strategic SEO initiatives and data-driven optimization.",
      responsibilities: [
        "Conducted keyword research using SEMrush, Ahrefs & Google Keyword Planner; increased organic reach by 35% within 2 months",
        "Improved on-page SEO through metadata and internal link optimisation, boosting keyword rankings for 10+ products",
      ],
    },
    {
      title: "Sales & Inventory Assistant",
      company: "Mobilise Company",
      location: "Birmingham, UK",
      period: "October 2024 - January 2025",
      description: "Enhanced customer experience and optimized inventory management processes.",
      responsibilities: [
        "Advised 100+ customers, increasing upsell rate by 20% through tailored recommendations",
        "Streamlined inventory control processes, reducing stock discrepancies by 18%",
        "Contributed to market research and sales trend reporting to support inventory planning",
      ],
    },
    {
      title: "Project Manager",
      company: "Motus Dept.",
      location: "Saudi Arabia",
      period: "September 2023 - October 2023",
      description: "Coordinated high-profile international sports events with VIP stakeholder management.",
      responsibilities: [
        "Coordinated logistics for international football clubs, including Manchester City and Al-Ittihad",
        "Managed real-time scheduling and hospitality, ensuring smooth delivery of services to over 120 VIP attendees",
        "Received commendation from operations head for excellence in stakeholder coordination",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-12">
          Experience
        </h2>
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="border-l-4 border-black dark:border-white pl-8 pb-8">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-black dark:text-white">
                  {exp.title}
                </h3>
                <p className="text-xl text-gray-600 dark:text-gray-400 mt-1">
                  {exp.company} • {exp.location}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                  {exp.period}
                </p>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {exp.description}
              </p>
              <ul className="space-y-2">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="mr-2 mt-1 text-black dark:text-white">▪</span>
                    <span className="text-gray-700 dark:text-gray-300">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
