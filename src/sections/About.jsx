import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";

/* Replace X.XX and XX% with your real marks */
const academicHighlights = [
  { label: "CGPA", value: "9.18", main: true },
  { label: "12th", value: "84%" },
  { label: "10th", value: "92%" },
];

function About() {
  return (
    <section id="about" className="section bg-paper">
      <div className="section-container">
        <SectionHeading title="About me">
          {/* A quick look at who I am, what I enjoy working on, and where I study. */}
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
          {/* LEFT – story + education */}
          <div className="flex flex-col gap-6 lg:col-span-3">
           <div className="rounded-3xl border border-line bg-[#C1AEDB] p-6 md:p-8">
              <h3 className="mb-4 text-xl font-bold">Who I am</h3>      

              

          <p className="mb-4 text-base leading-7 text-ink-2">
                I am an enthusiastic and motivated individual with an interest
                in technology, data, and problem-solving. I enjoy learning new
                technologies and applying my knowledge to practical tasks.
              </p>

              <p className="mb-3 text-sm leading-7">
                My interests lie in Java Full Stack Development and Data Analytics . 
                I like exploring data, creating meaningful
                visualizations, and developing web applications.
              </p>

              <p className="text-sm leading-7">
                I believe in continuous learning and improving my technical
                skills through projects, training, and practical experience.
              </p>
            </div>

            


            <h3 className="mb-4 text-xl font-bold">Education</h3>  
            <div className="rounded-3xl border border-line bg-[#3A245C] p-6 md:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-iris-soft ">
                  <Icon name="graduation" className="size-6" />
                </span>

                <div className="flex-1">
                  <h3 className="text-base font-bold text-white md:text-lg">
                    B.Tech in Computer Science and Engineering
                  </h3>
                  <p className="mt-1 text-sm text-white">
                    S. B. Jain Institute of Technology, Nagpur (RTMNU)
                  </p>
                </div>

                <span className="w-fit rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold text-ink">
                  2022 – 2026
                </span>
              </div>

                <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#B9A8DD]/20 px-4 py-2.5">
              <Icon name="award" className="size-5 text-[#E8DDF5]" />
              <div>
                <p className="text-xs font-medium text-white/70">
                  Academic Honors
                </p>
                <p className="text-sm font-bold text-white">
                  Honors in Data Science
                </p>
              </div>
            </div>
              <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
                {academicHighlights.map((item) => (
                  <li
                    key={item.label}
                    className={`rounded-full px-3.5 py-1.5 text-sm ${
                      item.main
                        ? "bg-ink text-white"
                        : "bg-iris-soft text-ink-2"
                    }`}
                  >
                    {item.label}{" "}
                    <span
                      className={`font-bold ${item.main ? "text-gold" : "text-iris"}`}
                    >
                      {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

           {/*RIGHT – areas of interest */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="flex-1 rounded-3xl bg-ink p-6 text-white">
              <span className="mb-4 grid size-11 place-items-center rounded-xl bg-white/10 text-gold">
                <Icon name="chart" className="size-5" />
              </span>
              <h3 className="mb-2 text-lg font-bold text-white">Data Analytics</h3>
              <p className="text-sm leading-6 text-white/70">
                Interested in data analysis, data visualization, SQL, Python,
                and Power BI. I enjoy working with datasets and discovering
                useful insights from data.
              </p>
            </div>

            <div className="flex-1 rounded-3xl bg-[#C2A9CF] p-6">
              <span className="mb-4 grid size-11 place-items-center rounded-xl bg-white text-iris">
                <Icon name="code" className="size-5" />
              </span>
              <h3 className="mb-2 text-lg font-bold">Java Full Stack Development</h3>
              <p className="text-sm leading-6 text-ink-2">
                Interested in developing web applications using Java, Spring
                Boot, React, HTML, CSS, JavaScript, and MySQL. I enjoy building
                functional and user-friendly applications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

 