import { useState } from "react";
import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";
import Tabs from "../components/Tabs";

const categories = ["NPTEL", "NPTEL Stars", "Others"];

/* "file" must match the real file name inside public/certificates/ */
const certifications = [
  // NPTEL Certificates
  { category: "NPTEL", title: "Data Analytics with Python", organization: "NPTEL", file: "Data Analytics with Python.pdf" },
  { category: "NPTEL", title: "Data Science for Engineers", organization: "NPTEL", file: "Data Science for Engineers.pdf" },
  { category: "NPTEL", title: "Python for Data Science", organization: "NPTEL", file: "Python for Data Science.pdf" },
  { category: "NPTEL", title: "Learning Analytics Tools", organization: "NPTEL", file: "Learning Analytics Tools (1).pdf" },
  { category: "NPTEL", title: "Introduction to Machine Learning", organization: "NPTEL", file: "Introduction to Machine Learning.pdf" },
  { category: "NPTEL", title: "Computer Vision", organization: "NPTEL", file: "Computer Vision.pdf" },
  { category: "NPTEL", title: "Design and Analysis of Algorithms", organization: "NPTEL", file: "Design and Analysis of Algorithms.pdf" },
  { category: "NPTEL", title: "Deep Learning for Computer Vision", organization: "NPTEL", file: "Deep Learning for Computer Vision.pdf" },
  { category: "NPTEL", title: "Reinforcement Learning", organization: "NPTEL", file: "Reinforcement Learning.pdf" },

  // NPTEL Stars
  { category: "NPTEL Stars", title: "Believers", organization: "NPTEL Stars", file: "NPTEL BELIEVERS .jpg" },
  { category: "NPTEL Stars", title: "Enthusiasts", organization: "NPTEL Stars", file: "NPTEL ENTHUSIASTS.jpg" },
  { category: "NPTEL Stars", title: "Motivated Learner", organization: "NPTEL Stars", file: "NPTEL MOTIVATED LEARNER.png" },

  // Other Certifications
  { category: "Others", title: "Deloitte Job Simulation Virtual Internship", organization: "Deloitte", file: "DeloiteJobSimulation.pdf" },
];

function Certifications() {
  const [activeCategory, setActiveCategory] = useState("NPTEL");

  const counts = Object.fromEntries(
    categories.map((category) => [
      category,
      certifications.filter((c) => c.category === category).length,
    ])
  );

  const filteredCertifications = certifications.filter(
    (certification) => certification.category === activeCategory
  );

  return (
    <section id="certifications" className="section bg-[#C9BDE0] ">
      <div className="section-container" >
        <SectionHeading title="Certifications ">
          Courses, certifications, and achievements that reflect my commitment
          to continuous learning.
        </SectionHeading>

        <Tabs
          items={categories}
          value={activeCategory}
          onChange={setActiveCategory}
          counts={counts}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ">
          {filteredCertifications.map((certification) => (
            <a
              key={certification.title}
              href={encodeURI(`/certificates/${certification.file}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-2xl border border-line bg-white p-5 transition-colors duration-200 hover:border-iris/50 hover:bg-mist hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-iris-soft text-iris ">
                <Icon name="award" className="size-6" />
              </span>

              <span className="min-w-0 flex-1 ">
                <span className="block font-display text-base font-bold leading-snug text-ink">
                  {certification.title}
                </span>
                <span className="mt-1 block text-sm text-ink">
                  {certification.organization}
                </span>
              </span>

              <Icon
                name="arrowUpRight"
                className="mt-1 size-5 shrink-0 text-muted transition-colors duration-200 group-hover:text-iris"
              />
              <span className="sr-only">(opens certificate)</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
