
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/services";

export default function Services() {
  return (
    <section id="services" className="section-padding surface-soft">
      <div className="container-width">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">// WHAT I BUILD</p>
          <h2 className="text-3xl font-bold sm:text-5xl">
            Practical engineering for real business needs.
          </h2>
          <p className="mt-5 text-sm leading-7 text-muted">
            Whether you're validating a new product or improving
            an existing business process, the focus is on
            building something useful and maintainable.
          </p>
        </div>

        <div className="border-t border-[var(--border)]">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="grid gap-5 border-b border-[var(--border)] py-8 md:grid-cols-[70px_1fr_1.2fr_40px] md:items-center"
              >
                <span className="mono text-sm text-[#3B82F6]">
                  {service.number}
                </span>

                <div className="flex items-center gap-3">
                  <Icon size={21} className="text-[#3B82F6]" />
                  <h3 className="text-lg font-bold">
                    {service.title}
                  </h3>
                </div>

                <div>
                  <p className="max-w-xl text-sm leading-7 text-muted">
                    {service.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="mono text-[9px] text-muted"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#contact"
                  aria-label={`Enquire about ${service.title}`}
                  className="hidden text-muted hover:text-[var(--accent)] md:block"
                >
                  <ArrowUpRight size={22} />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
