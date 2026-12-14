
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  LayoutDashboard,
  Layers3,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <div className="engineering-grid absolute inset-0 pointer-events-none" />

      <div className="container-width relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span className="mono text-[10px] tracking-wider text-muted">
              AVAILABLE FOR NEW PROJECTS
            </span>
          </div>

          <p className="eyebrow mb-5">
            // CUSTOM WEB APPLICATION STUDIO
          </p>

          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.12] sm:text-6xl lg:text-[68px]">
            Modern web applications,{" "}
            <span className="text-[#3B82F6]">
              built from idea to launch.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            I design and build custom web applications for
            startups and growing businesses. From your first
            product idea to the tools your business needs
            to operate better.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="primary-button">
              Start a Project
              <ArrowUpRight size={17} />
            </a>

            <a href="#work" className="secondary-button">
              View Selected Work
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-7 border-t border-[var(--border)] pt-7">
            <div>
              <p className="mono text-xs text-muted">01 / FOCUS</p>
              <p className="mt-2 text-sm font-semibold">Web Applications</p>
            </div>
            <div>
              <p className="mono text-xs text-muted">02 / APPROACH</p>
              <p className="mt-2 text-sm font-semibold">Product Engineering</p>
            </div>
            <div>
              <p className="mono text-xs text-muted">03 / DELIVERY</p>
              <p className="mt-2 text-sm font-semibold">Idea to Launch</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="surface overflow-hidden rounded-xl shadow-2xl">
            <div className="flex h-12 items-center gap-2 border-b border-[var(--border)] px-4">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#EAB308]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />

              <div className="mx-auto rounded-md bg-[var(--surface-soft)] px-8 py-1.5">
                <span className="mono text-[9px] text-muted">
                  muizlab.dev / preview
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="mono text-[10px] text-muted">
                    APPLICATION OVERVIEW
                  </p>
                  <h3 className="mt-2 text-xl font-bold">
                    Build something useful.
                  </h3>
                </div>
                <LayoutDashboard
                  size={25}
                  className="text-[#3B82F6]"
                />
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="surface-soft rounded-lg p-4">
                  <Code2 className="mb-4 text-[#3B82F6]" size={20} />
                  <p className="text-sm font-semibold">Custom Apps</p>
                  <p className="mt-1 text-xs text-muted">
                    Built around your needs
                  </p>
                </div>

                <div className="surface-soft rounded-lg p-4">
                  <Layers3 className="mb-4 text-[#10B981]" size={20} />
                  <p className="text-sm font-semibold">Product Systems</p>
                  <p className="mt-1 text-xs text-muted">
                    Structured to scale
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-[var(--border)] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">
                    Development workflow
                  </p>
                  <span className="mono text-[9px] text-[#10B981]">
                    ACTIVE
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {[
                    ["Discovery & planning", "01"],
                    ["Interface engineering", "02"],
                    ["Testing & deployment", "03"],
                  ].map(([name, number]) => (
                    <div
                      key={number}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="mono text-xs text-[#3B82F6]">
                          {number}
                        </span>
                        <span className="text-xs font-medium">
                          {name}
                        </span>
                      </div>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-xl border border-[var(--border)]" />
        </motion.div>
      </div>

      <a
        href="#work"
        aria-label="Scroll to selected work"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-muted md:block"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
