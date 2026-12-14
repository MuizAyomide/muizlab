
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";

function ProjectPreview({ type }) {
  return (
    <div className="surface-soft relative min-h-[220px] overflow-hidden p-5 sm:p-7">
      <div className="mb-5 flex items-center justify-between">
        <span className="mono text-[9px] text-muted">
          {type.toUpperCase()} / PREVIEW
        </span>
        <span className="h-2 w-2 rounded-full bg-[#10B981]" />
      </div>

      {type === "oasys" && (
        <div className="mx-auto max-w-sm rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="mono text-[9px] text-[#3B82F6]">
            DAILY VOCABULARY
          </p>
          <h3 className="mt-3 text-xl font-bold">Learn five words.</h3>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {["01", "02", "03", "04", "05"].map((n) => (
              <div
                key={n}
                className="flex aspect-square items-center justify-center rounded-md bg-[var(--surface-soft)] text-xs"
              >
                {n}
              </div>
            ))}
          </div>
          <div className="mt-4 h-2 rounded-full bg-[var(--surface-soft)]">
            <div className="h-full w-3/5 rounded-full bg-[#3B82F6]" />
          </div>
        </div>
      )}

      {type === "relay" && (
        <div className="mx-auto max-w-sm rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="mono text-[9px] text-[#3B82F6]">
            RELAY CONTROL PANEL
          </p>
          <h3 className="mt-3 text-xl font-bold">Device management</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="flex items-center justify-between rounded-md bg-[var(--surface-soft)] p-3"
              >
                <span className="text-xs">Relay {n}</span>
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              </div>
            ))}
          </div>
        </div>
      )}

      {type === "booking" && (
        <div className="mx-auto max-w-sm rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="mono text-[9px] text-[#3B82F6]">
            APPOINTMENT MANAGEMENT
          </p>
          <h3 className="mt-3 text-xl font-bold">Manage bookings</h3>
          <div className="mt-4 space-y-2">
            {["New appointment", "Customer records", "Availability"].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-md bg-[var(--surface-soft)] p-3 text-xs"
                >
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SelectedWork() {
  return (
    <section id="work" className="section-padding">
      <div className="container-width">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow mb-4">// SELECTED PROJECTS</p>
            <h2 className="text-3xl font-bold sm:text-5xl">
              Work that solves problems.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              A selection of independent products, engineering
              projects and interface concepts.
            </p>
          </div>
          <span className="mono text-xs text-muted">01 — 03</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`surface overflow-hidden rounded-xl ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="border-b border-[var(--border)]">
                <ProjectPreview type={project.visual} />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="eyebrow">{project.category}</span>
                  <span className="mono rounded border border-[var(--border)] px-2 py-1 text-[9px] text-muted">
                    {project.type}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold sm:text-2xl">
                      {project.name}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                      {project.description}
                    </p>
                  </div>

                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.name}`}
                      className="shrink-0 text-muted hover:text-[var(--accent)]"
                    >
                      <ExternalLink size={20} />
                    </a>
                  ) : (
                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-muted"
                    />
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="mono rounded border border-[var(--border)] px-3 py-2 text-[10px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
