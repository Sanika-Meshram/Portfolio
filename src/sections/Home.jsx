import Icon from "../components/Icon";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sanika-meshram-7515b2267",
    icon: "linkedin",
  },
  { label: "GitHub", href: "https://github.com/Sanika-Meshram", icon: "github" },
  { label: "Email", href: "mailto:sanikameshram1884@gmail.com", icon: "mail" },
];

function Home() {
  return (
    <section
      id="home"
      className="on-dark dot-grid relative overflow-hidden bg-ink py-16 md:py-24"
    >
      {/* Soft purple glow behind the photo */}
      <div
        className="pointer-events-none absolute -right-24 top-1/2 size-136 -translate-y-1/2 rounded-full bg-iris/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="section-container relative grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
        {/* LEFT – introduction */}
        <div>
          <p
            className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80"
            style={{ "--i": 0 }}
          >
            <span className="size-2 rounded-full bg-gold" aria-hidden="true" />
            Open to fresher roles
          </p>

          <h1
            className="hero-in text-[clamp(3.25rem,9vw,6.5rem)] font-extrabold leading-[0.95] text-white"
            style={{ "--i": 1 }}
          >
            Sanika
            <br />
            Meshram
          </h1>

          <h2
            className="hero-in mt-6 max-w-xl text-xl font-semibold leading-snug text-lilac md:text-2xl"
            style={{ "--i": 2 }}
          >
            Aspiring Data Analyst &amp; Java Full Stack Developer
          </h2>

          <p
            className="hero-in mt-5 max-w-xl text-base leading-8 text-white/70 lg:text-lg"
            style={{ "--i": 3 }}
          >
            I enjoy transforming data into meaningful insights and building
            interactive web applications. I am passionate about learning new
            technologies and creating solutions that make a difference.
          </p>

          <div
            className="hero-in mt-9 flex flex-wrap items-center gap-4"
            style={{ "--i": 4 }}
          >
            <a
              href="/resume/SanikaMeshram_Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffc657]"
            >
              <Icon name="download" className="size-5" />
              Download Resume
            </a>

            <a
              href="#projects"
              className="inline-flex items-center rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
            >
              View Projects
            </a>
          </div>

          <div
            className="hero-in mt-10 flex items-center gap-3"
            style={{ "--i": 5 }}
          >
            <span className="mr-1 text-sm text-white/60">Find me on</span>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={social.label}
                className="grid size-11 place-items-center rounded-full border border-white/20 text-white/80 transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <Icon name={social.icon} className="size-5" />
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT – photo in an arch */}
               {/* RIGHT – circular photo with gold border */}
        <div
          className="hero-in relative mx-auto w-full max-w-sm sm:max-w-md lg:ml-auto lg:mr-0 lg:max-w-lg"
          style={{ "--i": 3 }}
        >
          <div className="rounded-full border-4 border-gold p-3">
            <div className="aspect-square overflow-hidden rounded-full bg-ink-2">
              <img
                src="/images/profile.png"
                alt="Sanika Meshram"
                className="size-full object-cover object-[50%_15%]"
              />
            </div>
          </div>
        </div>
        </div>
    </section>
  );
}

export default Home;
