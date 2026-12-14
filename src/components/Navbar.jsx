import { useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import useTheme from "../hooks/useTheme";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const closeMenu = () => setMenuOpen(false);

  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 150);
  });

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md">
      <nav className="container-width flex h-[76px] items-center justify-between">
        <a 
          href="#home" 
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight sm:text-2xl"
        >
          <img 
            className="relative z-10 flex h-7 w-7 sm:h-8 sm:w-8" 
            src="muizLAB.svg" 
            alt="MuizLab Logo" 
          />

          <div className="overflow-hidden">
            <motion.div
              animate={{ 
                x: isScrolled ? "-100%" : "0%", 
                opacity: isScrolled ? 0 : 1 
              }}
              transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
              className="whitespace-nowrap"
            >
              Muiz<span className="text-[#3B82F6]">Lab</span>
              <span className="text-[#3B82F6]">.</span>
            </motion.div>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle colour theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] hover:border-[var(--accent)] sm:h-10 sm:w-10"
          >
            {theme === "dark" ? (
              <Sun size={16} />
            ) : (
              <Moon size={16} />
            )}
          </button>

          {/* Compact on mobile, standard size on sm+ */}
          <a
            href="#contact"
            className="primary-button inline-flex items-center gap-1 whitespace-nowrap !px-2.5 !py-2.5 !text-xs sm:gap-2 sm:!px-5 sm:!py-2.5 sm:!text-sm"
          >
            Book a Call
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] sm:h-10 sm:w-10 md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] md:hidden"
          >
            <div className="container-width flex flex-col gap-5 py-6">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-sm font-medium"
                >
                  {link.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={closeMenu}
                className="primary-button w-full"
              >
                Start a Project
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
