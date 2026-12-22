import profilePhoto from "../assets/profile.jpg";
import { useTypewriter } from "../hooks/useTypewriter";

const phrases = [
  "enterprise .NET features",
  "AI apps grounded in documents",
  "IoT and mobile apps",
  "software that works",
];

export default function Hero() {
  const typed = useTypewriter(phrases);

  return (
    <section id="home" className="px-6 pb-24 pt-12 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12">
        {/* Left: text */}
        <div className="flex min-w-0 flex-[1_1_32rem] flex-col gap-7">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em]">
            <span aria-hidden="true" className="h-[3px] w-8 bg-brand-orange" />
            HELLO, WORLD! I'M A SOFTWARE ENGINEER
          </p>

          <h1 className="font-display text-5xl font-bold leading-[1.04] tracking-tight md:text-7xl">
            Turning ideas into{" "}
            <span className="text-brand-orange">meaningful</span> software.
          </h1>

          <p className="font-display text-xl font-bold">
            I build <span className="text-brand-orange">{typed}</span>
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-brand-purple align-middle"
            />
          </p>

          <p className="max-w-xl text-lg leading-relaxed text-brand-muted">
            I'm Yogasri Anbalagan, a final-year Computer Science undergraduate
            building enterprise features in C# and .NET, and AI apps that
            ground their answers in source material.
          </p>

          <div className="mt-2 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex min-h-14 items-center rounded-full border-2 border-brand-purple px-8 text-base font-semibold text-brand-purple transition hover:-translate-y-0.5"
            >
              Contact Me
            </a>
            <a
              href="/yogasri-anbalagan-resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-14 items-center px-2 text-base font-semibold text-brand-purple underline decoration-brand-orange decoration-2 underline-offset-8 transition hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              View Resume ↗
            </a>
          </div>
        </div>

        {/* Right: photo placeholder + abstract shapes */}
        <div
          aria-hidden="true"
          className="relative h-[540px] w-full max-w-[520px] flex-[1_1_26rem]"
        >
          <div className="absolute right-0 top-[100px] h-[400px] w-[400px] rounded-full bg-brand-orange" />
          <div className="absolute left-3 top-2 h-14 w-14 rotate-12 rounded-2xl bg-brand-purple" />

          <img
            src={profilePhoto}
            alt="Yogasri Anbalagan"
            className="absolute left-[90px] top-[60px] h-[400px] w-[300px] rounded-t-[150px] rounded-b-[28px] border-[3px] border-brand-purple object-cover object-top"
          />

          <div className="absolute right-0 top-[30px] flex items-center gap-2.5 rounded-full border-2 border-brand-purple bg-page px-4 py-2.5 text-sm font-semibold">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-orange" />
            Available for opportunities
          </div>

          <div className="absolute bottom-2.5 left-0 w-[350px] rounded-3xl bg-brand-deep p-5 shadow-2xl">
            <div className="mb-3.5 flex gap-1.5">
              <span className="h-[11px] w-[11px] rounded-full bg-brand-orange" />
              <span className="h-[11px] w-[11px] rounded-full bg-white" />
              <span className="h-[11px] w-[11px] rounded-full bg-[#8C84BF]" />
            </div>
            <div className="font-mono text-sm leading-7 text-white">
              <div>const yogasri = {"{"}</div>
              <div className="pl-4">
                <span className="text-brand-orange">role</span>: "Software Engineer Intern",
              </div>
              <div className="pl-4">
                <span className="text-brand-orange">focus</span>: ["C#", ".NET", "AI"],
              </div>
              <div>{"};"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}