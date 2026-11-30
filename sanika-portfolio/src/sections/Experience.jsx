
import { useState } from "react";
import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";
import Tabs from "../components/Tabs";

const experienceCategories = ["Internships", "Virtual Internships"];

const experiences = [
  {
    category: "Internships",
    title: "Data Analytics Intern",
    organization: "Tinkerstream Innovations",
    duration: "May 2025 – June 2025",
    certificateUrl: "/certificates/TinkerStream- CompletionLetter.pdf",
    description:
      "Worked on a COVID-19 Impact Analysis project using global data. Analyzed confirmed cases, recoveries, deaths, and vaccination trends and created interactive visualizations using Python and Plotly.",
    technologies: ["Python", "Pandas", "Google Colab", "Plotly"],
  },
  {
    category: "Internships",
    title: "Java Full Stack Development Trainee",
    organization: "Nasscom",
    duration: "Dec 2025 – Feb 2026",
    certificateUrl: "/certificates/Nasscom-FSD.pdf",
    description:
      "I have undergo 3 Months java full stack development training including Core Java , Advance Java , Frontend , React.js, Backend , Springboot , Microservices , SQL , etc.",
    technologies: ["Java", "SpringBoot", "React.js", "Backend"],
  },

  {
    category: "Virtual Internships",
    title: "Deloitte Job Simulation",
    organization: "Deloitte",
    duration: " June 16th , 2026",
    certificateUrl: "/certificates/DeloiteJobSimulation.pdf",
    description:
      "Completed a virtual job simulation to gain exposure to professional work scenarios and develop practical problem-solving and analytical skills.",
    technologies: ["Data Analysis", "Problem Solving", "Business Insights"],
  },
  {
    category: "Virtual Internships",
    title: "GenAI Powered Data Analytics Job Simulation",
    organization: "TATA",
    duration: " Aug 16 , 2026",
    certificateUrl: "/certificates/Tata-Certificate.pdf",
    description:
      " Completed Virtual Job Simulation to understand the effective use of AI powered technologies in finding business insights and problem solving. ",
    technologies: ["Data Analytics", "Generative AI ", "Business Insights"],
  },
];

function Experience() {
  const [activeCategory, setActiveCategory] = useState("Internships");

  const filteredExperiences = experiences.filter(
    (experience) => experience.category === activeCategory
  );

  return (
    <section id="experience" className="section bg-mist">
      <div className="section-container">
        <SectionHeading title="Work experience">
          My internship experiences and virtual programs that have contributed
          to my professional development.
        </SectionHeading>

        <Tabs
          items={experienceCategories}
          value={activeCategory}
          onChange={setActiveCategory}
        />

        <div className="flex flex-col gap-6">
          {filteredExperiences.map((experience) => (
            <article
              key={experience.title}
              className="grid overflow-hidden rounded-3xl border border-line bg-white md:grid-cols-[17rem_1fr]"
            >
              {/* Organization and duration */}
              <div className="flex flex-col gap-4 bg-ink p-7 text-white md:p-8">
                <span className="grid size-12 place-items-center rounded-xl bg-white/10 text-gold">
                  <Icon name="briefcase" className="size-6" />
                </span>

                <div>
                  <p className="text-lg font-bold text-white">
                    {experience.organization}
                  </p>

                  <p className="mt-1 text-sm text-lilac">
                    {experience.duration}
                  </p>
                </div>

                
                {/* Completion certificate */}
              {experience.certificateUrl && (
                <a
                  href={experience.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="rounded-full border border-gold/60 px-3 py-1 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-ink">
                    View
                  </span>
                </a>
              )}
              </div>

              {/* Experience details */}
              <div className="p-7 md:p-8">
                <h3 className="mb-4 text-2xl font-bold">
                  {experience.title}
                </h3>

                <p className="mb-6 leading-8">
                  {experience.description}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-lg border border-line bg-mist px-3 py-1.5 text-sm font-medium text-ink-2"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
