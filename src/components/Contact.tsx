const email = "yogasri.anbalagan@gmail.com";
const linkedin = "https://www.linkedin.com/in/yogasri-anbalagan/";
const github = "https://github.com/yogasri-anbalagan";

export default function Contact() {
  return (
    <section id="contact" className="px-6 pb-24 pt-4 md:px-10">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-contact px-8 py-16 text-white md:px-14 md:py-[72px]">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-orange"
        />
        <div className="relative flex max-w-2xl flex-col gap-6">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em]">
            <span aria-hidden="true" className="h-[3px] w-8 bg-brand-orange" />
            04 — LET'S CONNECT
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-tight md:text-6xl">
            Have an opportunity?
          </h2>
          <p className="text-lg leading-relaxed text-[#E4E0F5]">
            I'd love to connect, collaborate and build something meaningful.
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-14 items-center rounded-full bg-brand-orange px-8 font-semibold text-brand-deep transition hover:-translate-y-0.5"
            >
              Email me
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center rounded-full border-2 border-white px-8 font-semibold transition hover:-translate-y-0.5"
            >
              LinkedIn
            </a>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center rounded-full border-2 border-white px-8 font-semibold transition hover:-translate-y-0.5"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}