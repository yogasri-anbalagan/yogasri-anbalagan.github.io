type Item = {
  label: string;
  title: string;
  body?: string;
  bullets?: string[];
  wide?: boolean;
  style: string;
};

const items: Item[] = [
  {
    label: "INTERNSHIP · AUG 2026 – PRESENT",
    title: "Software Engineer Intern, Hovid Berhad",
    bullets: [
      "Built HOS.UAM access-control pages and API endpoints in Blazor and ASP.NET Core for viewing HikCentral access groups and their members.",
      "Fixed a CSV validation bug so unknown employee codes appear as row-level errors while validation continues for the remaining records.",
      "Implemented item attribute management with EF Core and SQL Server, adding item-type-specific specification options to the Create Item and Edit Item forms.",
    ],
    wide: true,
    style: "bg-tint",
  },
  {
    label: "EDUCATION · SEPT 2023 – JUL 2027",
    title: "Universiti Kebangsaan Malaysia",
    body: "Bachelor of Computer Science with Honours. Previously at Kolej Matrikulasi Perak (Physical Science, CGPA 3.92).",
    style: "border-2 border-brand-purple",
  },
  {
    label: "LEADERSHIP",
    title: "Head of Technical Team",
    body: "Gerakan Pengguna Siswa Club. Led technical planning and support for club events.",
    style: "border-2 border-brand-purple",
  },
  {
    label: "SELECTED TRAINING",
    title: "Google coursework",
    body: "Configuration Management and the Cloud, Troubleshooting and Debugging Techniques, and Introduction to Git and GitHub.",
    wide: true,
    style: "bg-surface",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mb-12 flex flex-col gap-4">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em]">
            <span aria-hidden="true" className="h-[3px] w-8 bg-brand-orange" />
            03 — EXPERIENCE &amp; LEARNING
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            My development journey.
          </h2>
        </div>

        <div className="flex flex-wrap gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className={`reveal flex min-w-0 flex-col gap-3.5 rounded-[28px] p-9 ${
                item.wide ? "flex-[2_1_35rem]" : "flex-[1_1_18rem]"
              } ${item.style}`}
            >
              <span className="text-[13px] font-semibold tracking-[0.12em] text-brand-muted">
                {item.label}
              </span>
              <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">
                {item.title}
              </h3>
              {item.body && (
                <p className="leading-relaxed text-brand-muted">{item.body}</p>
              )}
              {item.bullets && (
                <ul className="flex list-disc flex-col gap-2.5 pl-5 leading-relaxed text-brand-muted">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}