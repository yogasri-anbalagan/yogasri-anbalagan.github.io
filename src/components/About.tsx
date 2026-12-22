const skillGroups = [
  {
    label: "PROGRAMMING & FRAMEWORKS",
    items: ["C#", "Python", "ASP.NET Core", "Blazor", "EF Core"],
    tint: "bg-tint",
  },
  {
    label: "DATA & AI",
    items: [
      "SQL Server",
      "Firebase Realtime Database",
      "Ollama",
      "Embeddings",
      "RAG",
    ],
    tint: "bg-tint",
  },
  {
    label: "TOOLS & WORKFLOW",
    items: ["Git", "GitHub", "Azure DevOps", "Reqnroll"],
    tint: "bg-tint",
  },
  {
    label: "ALSO USED IN PROJECTS",
    items: ["Java", "Spring Boot", "PHP", "MySQL", "React", "Tailwind CSS"],
    tint: "bg-surface",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-surface px-6 py-24 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-12">
        {/* Left: story */}
        <div className="reveal flex min-w-0 flex-[1_1_26rem] flex-col gap-5">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em]">
            <span aria-hidden="true" className="h-[3px] w-8 bg-brand-orange" />
            02 — ABOUT ME
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Building practical solutions through technology.
          </h2>
          <p className="text-lg leading-[1.7] text-brand-muted">
            I'm a final-year Computer Science undergraduate at Universiti
            Kebangsaan Malaysia with hands-on experience building enterprise
            application features in C# and .NET.
          </p>
          <p className="text-lg leading-[1.7] text-brand-muted">
            I've built two AI projects that use document retrieval to ground
            answers in source material, and I'm interested in developing and
            deploying AI applications using AWS and serverless architecture.
          </p>
          <p className="text-brand-muted">
            Languages: English (fluent), Malay (fluent), Tamil (native).
          </p>
        </div>

        {/* Right: skills card */}
        <div className="reveal flex min-w-0 flex-[1_1_28rem] flex-col gap-7 rounded-[32px] bg-page p-9">
          <h3 className="font-display text-2xl font-bold">Technical skills</h3>

          {skillGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-3">
              <span className="text-[13px] font-semibold tracking-[0.12em] text-brand-muted">
                {group.label}
              </span>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full px-4 py-2 text-sm font-medium ${group.tint}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}