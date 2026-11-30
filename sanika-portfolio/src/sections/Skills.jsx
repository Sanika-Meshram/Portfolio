import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";

/* "featured" makes a card wider and dark – used for Data Analytics,
   the area I'm aiming for. "wide" stretches a card across the full row. */
const skillCategories = [
  {
    title: "Data Analytics",
    icon: "chart",
    featured: true,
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
    skills: ["Java", "Spring Boot", "Spring MVC", "JDBC", "Hibernate", "REST APIs"],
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

               <div className="flex flex-col gap-4">
          {skillCategories.map((category) => {
            const dark = category.featured;

            return (
              <div
                key={category.title}
                className={`flex flex-col gap-5 rounded-2xl p-5 md:flex-row md:items-center md:gap-8 md:p-6 ${
                  dark ? "bg-ink text-white" : "border border-line bg-white"
                }`}
              >
                {/* Category name */}
                <div className="flex items-center gap-3 md:w-72 md:shrink-0">
                  <span
                    className={`grid size-11 place-items-center rounded-xl ${
                      dark ? "bg-white/10 text-gold" : "bg-iris-soft text-iris"
                    }`}
                  >
                    <Icon name={category.icon} className="size-5" />
                  </span>

                  <h3 className={`text-lg font-bold ${dark ? "text-white" : ""}`}>
                    {category.title}
                  </h3>
                </div>

                {/* Skills in a horizontal row */}
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-lg px-3.5 py-2 text-sm font-medium ${
                        dark
                          ? "bg-white/10 text-white"
                          : "border border-line bg-mist text-ink-2"
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
