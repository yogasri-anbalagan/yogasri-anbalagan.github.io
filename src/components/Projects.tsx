import { useState } from "react";

type Category = ".NET" | "AI" | "Mobile & IoT" | "Web & API";

const filters = ["All", ".NET", "AI", "Mobile & IoT", "Web & API"] as const;
type Filter = (typeof filters)[number];

type Project = {
  title: string;
  stat: { value: string; label: string };
  description: string;
  bullets: string[];
  tags: string[];
  categories: Category[];
  href: string;
  linkLabel?: string;
  label?: string;
};

const projects: Project[] = [
  {
    title: "Smart Energy Monitoring App",
    stat: { value: "Live", label: "usage data from ESP32 to Android" },
    description:
      "An Android app that collects and displays electricity usage in real time, using an ESP32 and Firebase Realtime Database.",
    bullets: [
      "Collects electricity usage data with an ESP32 and stores it in Firebase Realtime Database.",
      "Displays the usage in real time inside the Android app.",
      "Final year project, October 2025 to July 2026.",
    ],
    tags: ["Android", "ESP32", "Firebase"],
    categories: ["Mobile & IoT"],
    href: "/smart-energy-technical-report.pdf",
    linkLabel: "View technical report ↗",
    label: "FINAL YEAR PROJECT",
  },
  {
    title: "ParcelDesk Support Chatbot",
    stat: { value: "40/40", label: "evaluation cases passed" },
    description:
      "A browser-based support chatbot for a fictional online store. It answers from help articles, cites its sources and refuses private or off-topic requests.",
    bullets: [
      "Answers order, delivery, return and refund questions from 30 help articles, with a link to the source article.",
      "Embeds article sections with all-minilm and ranks them by cosine similarity, then qwen2.5:1.5b selects the supporting passage.",
      "Refuses private or off-topic requests and offers a human handoff when it can't resolve a question.",
      "Passed all 40 evaluation cases, up from 38 on the first run, after fixing a privacy rule and a restocking-fee evidence gap.",
    ],
    tags: ["C#", "ASP.NET Core", "Ollama", "Embeddings"],
    categories: [".NET", "AI"],
    href: "https://github.com/yogasri-anbalagan/support-chatbot-guardrails",
  },
  {
    title: "Document Q&A with Citations",
    stat: { value: "PDF", label: "answers with page-level citations" },
    description:
      "Upload a text-based PDF, ask a question and inspect the passage behind the answer, with a page-level citation.",
    bullets: [
      "Extracts PDF text page by page with PdfPig, splits it into overlapping chunks and ranks them by keyword overlap.",
      "Ollama running Qwen2.5 1.5B proposes an answer and a supporting page.",
      "The app checks that the cited page was actually retrieved before it formats the citation, and the reader can expand the passage to verify it.",
      "Falls back when the uploaded document can't answer the question.",
    ],
    tags: ["C#", "ASP.NET Core", "PdfPig", "Ollama"],
    categories: [".NET", "AI"],
    href: "https://github.com/yogasri-anbalagan/document-qa-rag",
  },
  {
    title: "Purchase Request & Approval System",
    stat: { value: "4", label: "layered projects, domain to UI" },
    description:
      "An internal purchasing workflow where employees submit purchase requests and an assigned approver approves or rejects them, with a full workflow history.",
    bullets: [
      "Requesters create a draft, submit it for approval and track its status. Approvers open assigned requests from a pending inbox and approve them, or reject them with a reason.",
      "Workflow history shows who acted, when they acted and how the status changed.",
      "Concurrent decisions are handled safely: a decision made from a stale copy can't overwrite a saved decision or add a conflicting history entry.",
      "Built as separate Domain, Application, Infrastructure and Blazor projects, with Reqnroll domain tests and a SQLite integration test.",
    ],
    tags: ["ASP.NET Core", "Blazor", "EF Core", "SQLite"],
    categories: [".NET", "Web & API"],
    href: "https://github.com/yogasri-anbalagan/purchase-request-approval",
  },
  {
    title: "Employee Management REST API",
    stat: { value: "5", label: "REST endpoints, in-memory or PostgreSQL" },
    description:
      "A Java and Spring Boot REST API for creating, retrieving, updating and deleting employee records, with in-memory or PostgreSQL storage.",
    bullets: [
      "Started in the HPE Software Engineering Job Simulation on Forage, then extended with full CRUD, validation, PostgreSQL persistence, integration tests and CI.",
      "Normalizes employee IDs and returns clear 400, 404 and 409 errors, so a duplicate ID can't overwrite the original record. Also has pagination and Swagger UI docs.",
      "Layered design: controller, service, mapper and a repository interface with in-memory and Spring Data JPA implementations.",
      "Tested with JUnit, MockMvc and Testcontainers (a temporary PostgreSQL 17 database), and built on every pull request with GitHub Actions.",
    ],
    tags: ["Java", "Spring Boot", "PostgreSQL", "GitHub Actions"],
    categories: ["Web & API"],
    href: "https://github.com/yogasri-anbalagan/employee-management-rest-api",
  },
  {
    title: "MyBike Inventory & Order System",
    stat: { value: "4", label: "modules: products, customers, staff, orders" },
    description:
      "A staff-only PHP and MySQL dashboard for a bicycle retailer, covering products, customers, staff, orders and invoices.",
    bullets: [
      "Full create, read, update and delete management for products (with images), customers, staff accounts and orders.",
      "Orders link customers to products through line-item order details, and invoices are generated from completed orders.",
      "Session-based staff login, with protected pages that send signed-out visitors to the login page.",
      "Individual project for TP2543 Web Programming at UKM, built over four stages from a static HTML interface to a database-driven, authenticated system.",
    ],
    tags: ["PHP", "MySQL", "Bootstrap", "jQuery"],
    categories: ["Web & API"],
    href: "https://github.com/yogasri-anbalagan/mybike-ordering-system",
  },
];

export default function Projects() {
  const [active, setActive] = useState<Filter>("All");
  const [openTitles, setOpenTitles] = useState<string[]>([]);

  const visible =
    active === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(active));

  const toggle = (title: string) =>
    setOpenTitles((current) =>
      current.includes(title)
        ? current.filter((t) => t !== title)
        : [...current, title]
    );

  return (
    <section id="work" className="px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="reveal mb-8 flex flex-col gap-4">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em]">
            <span aria-hidden="true" className="h-[3px] w-8 bg-brand-orange" />
            01 — SELECTED WORK
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Things I've built.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-brand-muted">
            A selection of projects where I turn concepts into working
            applications. Press + to see the details.
          </p>
        </div>

        <div
          className="mb-8 flex flex-wrap gap-3"
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
              className={`min-h-11 rounded-full border-2 border-brand-purple px-5 text-sm font-semibold transition hover:-translate-y-0.5 ${
                active === filter
                  ? "bg-brand-purple text-page"
                  : "bg-page text-brand-purple"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <ul className="border-t-2 border-brand-purple/20">
          {visible.map((project) => {
            const index = projects.indexOf(project);
            const number = String(index + 1).padStart(2, "0");
            const isOpen = openTitles.includes(project.title);
            const buttonId = `project-button-${index}`;
            const panelId = `project-panel-${index}`;
            const hasLink = project.href !== "#";

            return (
              <li
                key={project.title}
                className="animate-fade-up border-b-2 border-brand-purple/20 motion-reduce:animate-none"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggle(project.title)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-center gap-4 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange md:gap-8"
                  >
                    <span className="w-8 shrink-0 font-display text-lg font-semibold text-brand-orange md:w-10">
                      {number}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="font-display text-2xl font-bold leading-tight transition-colors group-hover:text-brand-orange md:text-3xl">
                        {project.title}
                      </span>
                      <span className="text-sm font-medium text-brand-muted">
                        {project.label ? `${project.label} · ` : ""}
                        {project.tags.join(" · ")}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-orange text-2xl font-semibold leading-none text-brand-deep transition-transform group-hover:scale-110 motion-reduce:transition-none"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="mb-6 grid gap-6 rounded-[24px] bg-tint p-6 md:grid-cols-[13rem_1fr] md:gap-10 md:p-8">
                      <div className="flex flex-col gap-1">
                        <span className="font-display text-5xl font-bold leading-none tracking-tight text-brand-orange">
                          {project.stat.value}
                        </span>
                        <span className="text-sm font-medium text-brand-muted">
                          {project.stat.label}
                        </span>
                      </div>

                      <div className="flex min-w-0 flex-col gap-4">
                        <p className="leading-relaxed text-brand-muted">
                          {project.description}
                        </p>
                        <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-brand-muted">
                          {project.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                        {hasLink && (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-flex min-h-12 w-fit items-center rounded-full bg-brand-orange px-6 font-semibold text-brand-deep transition hover:-translate-y-0.5 motion-reduce:transition-none"
                          >
                            {project.linkLabel ?? "View repository ↗"}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}