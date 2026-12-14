import { useEffect } from "react";
import { motion } from "motion/react";

export default function IntroScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#0B0F19] text-white"
    >
      <motion.div
        initial={{ x: "var(--mobile-offset)" }}
        animate={{ x: "0px" }}
        transition={{
          delay: 3.0,
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative flex items-center justify-center [--mobile-offset:-2.5rem] sm:[--mobile-offset:0px]"
      >
        {/* Logo remains fixed in the center */}
        <img
          src="/muizLAB.svg"
          alt="MuizLab Logo"
          className="relative z-20 h-12 w-12 object-contain"
        />

        {/* Wordmark */}
        <motion.div
          initial={{
            x: "-100%",
            opacity: 0,
            clipPath: "inset(0 0 0 100%)",
          }}
          animate={{
            // 1. Starts tucked on the right (-100% from left-full)
            // 2. Slides out to resting position on the right (0%)
            // 3. Pauses
            // 4. Slides straight through/behind the logo to the left side (-260%)
            x: ["-30%", "0%", "0%", "-20%"],
            opacity: 1,
            // Clips the left edge while emerging, then clips the right edge as it enters the logo's left side
            clipPath: [
              "inset(0 0 0 100%)",
              "inset(0 0 0 0%)",
              "inset(0 0 0 0%)",
              "inset(0 100% 0 0)",
            ],
          }}
          transition={{
            duration: 3.5,
            delay: 0.5,
            times: [0, 0.3, 0.65, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute left-full ml-2 whitespace-nowrap text-3xl font-extrabold tracking-tight"
        >
          Muiz<span className="text-[#3B82F6]">Lab</span>
          <span className="text-[#3B82F6]">.</span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
