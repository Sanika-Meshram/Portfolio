/* Heading used at the top of every section.
   Title on the left, one-line description on the right (stacks on mobile). */

function SectionHeading({ title, children, dark = false }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-12">
      <h2
        className={`text-4xl font-bold md:text-5xl ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>

      {children && (
        <p
          className={`max-w-md text-base leading-7 ${
            dark ? "text-white/70" : "text-body"
          }`}
        >
          {children}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
