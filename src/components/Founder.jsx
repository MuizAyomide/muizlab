
import { ArrowUpRight } from "lucide-react";

export default function Founder() {
  return (
    <section id="about" className="section-padding surface-soft">
      <div className="container-width grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
        <div className="flex min-h-[280px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[var(--border)] text-4xl font-bold">
              M<span className="text-[#3B82F6]">.</span>
            </div>
            <p className="mono mt-5 text-[10px] text-muted">
              FOUNDER / MUIZLAB
            </p>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4">// THE PERSON BEHIND THE WORK</p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            Built with a practical engineering mindset.
          </h2>

          <p className="mt-6 text-sm leading-8 text-muted">
            I'm Akinrinola Muiz Ayomide, a frontend developer
            and the founder of MuizLab. I work on web applications
            that solve practical problems for businesses and
            product teams.
          </p>

          <p className="mt-4 text-sm leading-8 text-muted">
            My approach combines interface development,
            application architecture and attention to the
            details that make software useful in everyday work.
            I believe in clear communication, thoughtful
            decisions and building within the actual needs
            of a project.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#3B82F6]"
          >
            Let's discuss your project
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
