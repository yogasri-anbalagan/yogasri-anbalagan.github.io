import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-40% 0px -55% 0px" }
    );

    links.forEach(({ href }) => {
      const element = document.getElementById(href.slice(1));
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-page/85 px-6 py-4 backdrop-blur md:px-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <a
          href="#home"
          className="flex items-center gap-3 font-display text-xl font-bold tracking-wide text-brand-purple"
        >
          <span
            aria-hidden="true"
            className="h-[18px] w-[18px] rounded-md bg-brand-orange"
          />
          YOGASRI ANBALAGAN
        </a>

        <nav
          aria-label="Main"
          className="flex flex-wrap items-center gap-x-7 gap-y-2"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href.slice(1) ? "true" : undefined}
              className={`border-b-2 py-2 font-medium text-brand-purple transition ${
                active === link.href.slice(1)
                  ? "border-brand-orange"
                  : "border-transparent hover:border-brand-purple/30"
              }`}
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center rounded-full bg-brand-purple px-6 text-sm font-semibold text-page transition hover:-translate-y-0.5"
          >
            Contact Me
          </a>
        </nav>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[3px] bg-brand-orange"
        style={{ width: `${progress}%` }}
      />
    </header>
  );
}