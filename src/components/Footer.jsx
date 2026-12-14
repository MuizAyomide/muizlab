
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="container-width">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#home" className="text-2xl font-extrabold">
                 <a rel="icon" type="image/svg+xml" href="/muizLAB.svg" />
              Muiz<span className="text-[#3B82F6]">Lab</span>.
            </a>
            <p className="mt-3 max-w-sm text-xs leading-6 text-muted">
              Independent web application development for
              startups and growing businesses.
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            <a href="#work" className="text-xs text-muted hover:text-[var(--accent)]">
              Work
            </a>
            <a href="#services" className="text-xs text-muted hover:text-[var(--accent)]">
              Services
            </a>
            <a href="#about" className="text-xs text-muted hover:text-[var(--accent)]">
              About
            </a>
            <a href="#contact" className="text-xs text-muted hover:text-[var(--accent)]">
              Contact
            </a>
          </div>

          <div className="flex gap-4">
            <a
              href="mailto:YOUR_EMAIL@example.com"
              aria-label="Email MuizLab"
              className="text-muted hover:text-[var(--accent)]"
            >
              <Mail size={19} />
            </a>
            <a
              href="https://github.com/MuizAyomide"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-muted hover:text-[var(--accent)]"
            >
              <span className="text-xs">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-muted hover:text-[var(--accent)]"
            >
              <span className="text-xs">LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-6 sm:flex-row">
          <p className="mono text-[10px] text-muted">
            © {new Date().getFullYear()} MUIZLAB. ALL RIGHTS RESERVED.
          </p>
          <p className="mono text-[10px] text-muted">
            DESIGNED & DEVELOPED BY AKINRINOLA MUIZ.
          </p>
        </div>
      </div>
    </footer>
  );
}
