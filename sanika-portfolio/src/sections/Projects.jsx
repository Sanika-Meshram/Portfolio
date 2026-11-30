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
    title: "Frontend Project",
    category: "Frontend",
    description:
      "A responsive web application designed with a clean interface and user-friendly experience.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    github: "#",
    demo: "#",
  },
  {
    title: "ShopEase – E-commerce Application",
    category: "Full Stack",
    description:
      "A full-stack e-commerce application with product management, user authentication, and REST API integration.",
    technologies: ["React", "Java", "Spring Boot", "MySQL", "JWT"],
    github: "#",
    demo: "#",
  },
  {
    title: "FinTrack Pro – Expense Manager",
    category: "Full Stack",
    description:
      "An expense and recurring payment management application with expense anomaly detection and spending insights.",
    technologies: ["React", "Spring Boot", "MySQL", "Python", "Machine Learning"],
    github: "#",
    demo: "#",
  },
  {
    title: "COVID-19 Impact Analysis",
    category: "Data Analysis",
    description:
      "Analyzed global COVID-19 data to explore confirmed cases, recoveries, deaths, and vaccination trends using interactive visualizations.",
    technologies: ["Python", "Pandas", "Google Colab", "Plotly"],
    github: "#",
    demo: "#",
  },
  {
    title: "Lok Sabha Election 2024 Dashboard",
    category: "Data Analysis",
    description:
      "An interactive Power BI dashboard analyzing Maharashtra election results, party performance, constituency winners, and vote shares.",
    technologies: ["Power BI", "Data Visualization", "Data Analysis"],
    github: "#",
    demo: "#",
  },
  {
    title: "E-commerce Sales Dashboard",
    category: "Data Analysis",
    description:
      "An interactive dashboard presenting e-commerce sales performance, revenue trends, and business insights.",
    technologies: ["Power BI", "Excel", "Data Analysis"],
    github: "#",
    demo: "#",
  },
];

/* Look of each card header, by category */
const categoryStyle = {
  Frontend: { icon: "layout", header: "bg-iris-soft text-iris" },
  "Full Stack": { icon: "server", header: "bg-ink text-gold" },
  "Data Analysis": { icon: "chart", header: "bg-gold-soft text-ink" },
};

/* A link that is still "#" shows as a disabled button until you add the real URL */
function ProjectLink({ href, children, primary }) {
  const base =
    "flex-1 rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition-colors duration-200";

  if (!href || href === "#") {
    return (
      <span
        aria-disabled="true"
        title="Link coming soon"
        className={`${base} cursor-not-allowed border border-line text-muted/70`}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${
        primary
          ? "bg-ink text-white hover:bg-iris"
          : "border border-line text-iris hover:bg-iris-soft"
      }`}
    >
      {children}
    </a>
  );
}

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
    <section id="projects" className="section bg-paper">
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
                <div className={`flex items-center justify-between px-6 py-5 ${style.header}`}>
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
                        className="rounded-lg border border-line bg-mist px-2.5 py-1.5 text-xs font-medium text-ink-2"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-3">
                    <ProjectLink href={project.github} primary>
                      GitHub
                    </ProjectLink>
                    <ProjectLink href={project.demo}>Live Demo</ProjectLink>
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
