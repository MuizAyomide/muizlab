
import { motion } from "motion/react";

const steps = [
  {
    number: "01",
    title: "Discovery & Scope",
    description:
      "We discuss your idea, business requirements, users and priorities. Together, we define what needs to be built and what can wait.",
    output: "A clear project scope",
  },
  {
    number: "02",
    title: "Build & Weekly Demos",
    description:
      "I design and develop the application in manageable stages, sharing progress and collecting feedback throughout development.",
    output: "A working application",
  },
  {
    number: "03",
    title: "Launch & Support",
    description:
      "After testing, we deploy the application, configure the production environment and address issues identified after launch.",
    output: "A deployed product",
  },
];

export default function Process() {
  return (
    <section id="process" className="section-padding">
      <div className="container-width">
        <div className="mb-14">
          <p className="eyebrow mb-4">// HOW I WORK</p>
          <h2 className="text-3xl font-bold sm:text-5xl">
            From conversation to deployment.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
            A straightforward development process that keeps
            decisions, progress and expectations clear.
          </p>
        </div>

        <div className="grid gap-0 border-t border-[var(--border)] md:grid-cols-3 md:border-l">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="border-b border-[var(--border)] py-8 md:border-r md:px-7 md:py-10"
            >
              <span className="mono text-sm text-[#3B82F6]">
                / {step.number}
              </span>

              <h3 className="mt-8 text-xl font-bold">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-muted">
                {step.description}
              </p>

              <div className="mt-9 border-t border-[var(--border)] pt-5">
                <p className="mono text-[9px] text-muted">
                  EXPECTED OUTPUT
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {step.output}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
