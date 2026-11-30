
import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";

const skillCategories = [
  {
    title: "Data Analytics",
    icon: "chart",
    skills: ["Python", "Pandas", "NumPy", "Power BI", "Excel", "Plotly"],
  },
  {
    title: "Programming Languages",
    icon: "code",
    skills: ["C", "C++", "Java", "JavaScript", "SQL", "Python"],
  },
  {
    title: "Frontend Development",
    icon: "layout",
    skills: ["HTML", "CSS", "React.js", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: "server",
    skills: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "JDBC",
      "Hibernate",
      "REST APIs",
      "Microservices"
    ],
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["MySQL", "MongoDB"],
  },
  {
    title: "Tools & Technologies",
    icon: "tools",
    skills: ["Git", "GitHub", "Postman", "Swagger", "VS Code", "IntelliJ IDEA"],
  },
];

function Skills() {
  return (
    <section id="skills" className="section bg-mist">
      <div className="section-container">

        <SectionHeading title="Technical skills">
          Technologies and tools I use for application development,
          programming, and data analysis.
        </SectionHeading>

        {/* Skill cards grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">

          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="flex h-full flex-col items-center gap-5 rounded-2xl border border-line bg-[#C1AEDB] p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              {/* Category icon */}
              <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white/50 text-iris">
                <Icon name={category.icon} className="size-7" />
              </span>

              {/* Category title */}
              <h3 className="min-h-12 text-lg font-bold text-ink">
                {category.title}
              </h3>

              {/* Skill tags */}
              <ul className="flex flex-wrap justify-center gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                        className="rounded-xl border border-[#A88FCB] bg-[#A88FCB] px-3 py-2 text-sm font-medium text-black"                  >
                    {skill}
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

export default Skills;
