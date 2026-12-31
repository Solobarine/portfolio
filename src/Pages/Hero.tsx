import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Orbit } from "lucide-react";
import Space from "../3d/Scenes/Space";
import SpaceHud from "../Components/SpaceHud";
import Socials from "../Components/Socials";
import { useNavigate } from "react-router-dom";

const button =
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-colors";

const Hero = () => {
  const navigate = useNavigate();

  const [explore, setExplore] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);

  const exitExplore = () => {
    setExplore(false);
    setSelected(null);
    setPaused(false);
  };

  // while exploring: lock page scroll, and let Escape step back out
  useEffect(() => {
    if (!explore) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (selected) setSelected(null);
      else exitExplore();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [explore, selected]);

  return (
    <div
      className={
        explore ? "fixed inset-0 z-[100] bg-black" : "relative overflow-hidden"
      }
    >
      <Space
        explore={explore}
        selected={selected}
        paused={paused}
        onSelect={setSelected}
      />

      {explore ? (
        <SpaceHud
          selected={selected}
          paused={paused}
          onSelect={setSelected}
          onTogglePause={() => setPaused((p) => !p)}
          onExit={exitExplore}
        />
      ) : (
        <>
          {/* darkens the left side so the text stays readable */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

          <div className="absolute inset-0 z-10 overflow-y-auto" id="hero">
            <motion.div
              className="flex min-h-full flex-col justify-center px-6 py-24 sm:pl-32"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <p className="mb-6 flex w-fit items-center gap-2.5 rounded-md border border-white/15 bg-black/30 px-3 py-1.5 text-sm text-neutral-200 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available for opportunities
              </p>

              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
                Software Engineer
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
                Solomon Akpuru
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                I am a software engineer passionate about designing and
                developing user-centered web applications. My mission is to
                bring ideas to life with apps that are{" "}
                <span className="font-semibold text-white">
                  scalable, reliable
                </span>{" "}
                and stand out from the competition.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/downloadables/solomon_akpuru_resume.pdf"
                  download
                  className={`${button} bg-sky-700 text-white hover:bg-sky-800`}
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
                <button
                  onClick={() => navigate("/#projects")}
                  className={`${button} border border-white/25 bg-black/30 text-white backdrop-blur-sm hover:bg-white/10`}
                >
                  View My Work
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    window.scrollTo({ top: 0 });
                    setExplore(true);
                  }}
                  className={`${button} text-neutral-300 hover:text-white`}
                >
                  <Orbit className="h-4 w-4" />
                  Explore Space
                </button>
              </div>
            </motion.div>

            <Socials customStyles="hidden gap-3 sm:absolute sm:left-7 sm:top-0 sm:flex sm:h-full sm:flex-col sm:justify-center" />

            <button
              onClick={() => navigate("/#about")}
              className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-400 transition-colors hover:text-white sm:flex"
            >
              Scroll
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Hero;
