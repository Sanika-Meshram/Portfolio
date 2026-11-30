/* Pill-style tab switcher shared by Projects, Experience and Certifications. */

function Tabs({ items, value, onChange, counts }) {
  return (
    <div
      className="mb-8 inline-flex max-w-full flex-wrap gap-1 rounded-3xl bg-iris-soft p-1"
      role="group"
    >
      {items.map((item) => {
        const isActive = value === item;

        return (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-pressed={isActive}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200 ${
              isActive
                ? "bg-ink text-white shadow-sm"
                : "text-ink-2 hover:bg-white/70"
            }`}
          >
            {item}
            {counts && (
              <span className={`ml-2 text-xs ${isActive ? "text-lilac" : "text-muted"}`}>
                {counts[item]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
