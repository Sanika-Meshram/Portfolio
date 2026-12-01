
import { useState } from "react";
import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";
import Tabs from "../components/Tabs";

const projectCategories = [
  "Frontend",
  "Full Stack",
  "Data Analysis",
];

const projects = [
  {
    title: " Portfolio Website",
    category: "Frontend",
    description:
      "A responsive personal portfolio website using React.js and Tailwind CSS to showcase my skills, projects, experience, and certifications.",
    technologies: ["HTML", " Tailwind CSS", "JavaScript", "React"],
    github: "https://github.com/Sanika-Meshram/Portfolio",
  },
  {
    title: "ShopEase – E-commerce Application",
    category: "Full Stack",
    description:
      "A full-stack e-commerce application with product management, user authentication, and REST API integration.",
    technologies: ["React", "Java", "Spring Boot", "MySQL", "JWT"],
    github: "https://github.com/Sanika-Meshram/Ecommrce-excellar-project",
  },
  {
    title: "FinTrack Pro – Expense Manager",
    category: "Full Stack",
    description:
      "An expense and recurring payment management application with expense anomaly detection and spending insights.",
    technologies: ["React", "Spring Boot", "MySQL", "Python", "Machine Learning"],
    github: "https://github.com/Sanika-Meshram/FinTrack-FullStcak",
  },
  {
    title: "COVID-19 Impact Analysis",
    category: "Data Analysis",
    description:
      "Analyzed global COVID-19 data to explore confirmed cases, recoveries, deaths, and vaccination trends using interactive visualizations.",
    technologies: ["Python", "Pandas", "Google Colab", "Plotly"],
    github: "https://github.com/Sanika-Meshram/Covid19-DataAnalysis",
  },
  {
    title: "Lok Sabha Election 2024 Dashboard",
    category: "Data Analysis",
    description:
      "An interactive Power BI dashboard analyzing Maharashtra election results, party performance, constituency winners, and vote shares.",
    technologies: ["Power BI", "Data Visualization", "Data Analysis"],
    github: "https://github.com/Sanika-Meshram/LokSabha-ElectionAnalysis",
  },
  {
    title: "E-commerce Sales Dashboard",
    category: "Data Analysis",
    description:
      "An interactive dashboard presenting e-commerce sales performance, revenue trends, and business insights.",
    technologies: ["Power BI", "Excel", "Data Analysis"],
    github: "https://github.com/Sanika-Meshram/E-Commerce-Dashboard",
  },
];

const categoryStyle = {
  Frontend: { icon: "layout", header: "bg-ink text-gold" },
  "Full Stack": { icon: "server", header: "bg-ink text-gold" },
  "Data Analysis": { icon: "chart", header: "bg-ink text-gold" },
};

function Projects() {
  const [activeCategory, setActiveCategory] = useState("Data Analysis");

  const counts = Object.fromEntries(
    projectCategories.map((category) => [
      category,
      projects.filter((project) => project.category === category).length,
    ])
  );

  const filteredProjects = projects.filter(
    (project) => project.category === activeCategory
  );

  return (
    <section id="projects" className="section bg-[#E8DFF5]">
      <div className="section-container">
        <SectionHeading title="Projects">
          A collection of projects showcasing my skills in frontend
          development, full-stack development, and data analysis.
        </SectionHeading>

        <Tabs
          items={projectCategories}
          value={activeCategory}
          onChange={setActiveCategory}
          counts={counts}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const style = categoryStyle[project.category];

            return (
              <article
                key={project.title}
                className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow duration-200 hover:shadow-xl hover:shadow-iris/10"
              >
                <div
                  className={`flex items-center justify-between px-6 py-5 ${style.header}`}
                >
                  <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-ink">
                    {project.category}
                  </span>

                  <Icon name={style.icon} className="size-8 opacity-80" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-3 text-xl font-bold leading-snug">
                    {project.title}
                  </h3>

                  <p className="mb-5 flex-1 text-sm leading-7">
                    {project.description}
                  </p>

                  <ul className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-lg border border-line bg-[#D5CDE5] px-2.5 py-1.5 text-xs font-medium text-ink-2"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between border-t border-line pt-4">
                    <span className="text-sm font-semibold text-ink-2">
                      GitHub Repository
                    </span>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="rounded-full border border-iris/40 px-4 py-1.5 text-xs font-semibold text-iris transition-colors hover:bg-iris hover:text-white"
                    >
                      View
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
