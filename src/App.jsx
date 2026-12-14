
import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import IntroScreen from "./components/IntroScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SelectedWork from "./components/SelectedWork";
import Services from "./components/Services";
import Process from "./components/Process";
import Founder from "./components/Founder";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);

  const completeIntro = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <AnimatePresence>
        {!introComplete && (
          <IntroScreen
            key="intro"
            onComplete={completeIntro}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={introComplete ? "" : "pointer-events-none"}
      >
        <Navbar />

        <main>
          <Hero />
          <SelectedWork />
          <Services />
          <Process />
          <Founder />
          <Contact />
        </main>

        <Footer />
      </motion.div>
    </div>
  );
}
