import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { name: "Case Studies", href: "/case-studies" },
  { name: "Skills", href: "/#skills" },
  { name: "Education", href: "/#education" },
  { name: "Experience", href: "/#experience" },
  { name: "Projects", href: "/#projects" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

const sections = [
  "hero",
  "skills",
  "education",
  "experience",
  "projects",
  "about",
  "contact",
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [onHero, setOnHero] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrollProgress, setScrollProgress] = useState(0);

  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const hero = document.getElementById("hero");
      setOnHero(
        pathname === "/" && !!hero && hero.getBoundingClientRect().bottom > 64,
      );
      setScrollProgress(scrollable > 0 ? Math.min(scrollY / scrollable, 1) : 0);

      const current = sections.find((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= 100 && rect.bottom >= 100;
      });
      if (current) setActiveSection(current);
    };

    // run once now, so the bar is right before the first scroll
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    navigate(href);
  };

  const isActive = (href: string) =>
    href.startsWith("/#")
      ? pathname === "/" && activeSection === href.substring(2)
      : pathname.startsWith(href);

  const name = onHero ? "text-white" : "text-neutral-900 dark:text-white";
  const muted = onHero
    ? "text-neutral-300 hover:text-white"
    : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white";

  return (
    <>
      <div
        className="fixed left-0 right-0 top-0 z-50 h-0.5 origin-left bg-sky-500"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <nav
        className={`fixed top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-300 ${
          onHero
            ? "border-white/10 bg-black/20"
            : "border-neutral-200 bg-white/90 dark:border-neutral-800 dark:bg-neutral-900/90"
        }`}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <button
            className="flex items-center gap-3 text-left"
            onClick={() => handleNavClick("/")}
          >
            <motion.div
              className="relative"
              animate={{ rotate: [0, 360] }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              <img
                src="/logo.avif"
                alt="Solomon Akpuru - Portfolio Logo"
                className="w-10 h-10 rounded-full border-2 border-sky-400/50 shadow-lg"
                loading="lazy"
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400/20 to-purple-400/20"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              />
            </motion.div>
            <span className="hidden sm:block">
              <span className={`block text-sm font-semibold ${name}`}>
                Solomon Akpuru
              </span>
              <span
                className={`block text-xs ${onHero ? "text-neutral-300" : "text-neutral-500 dark:text-neutral-400"}`}
              >
                Software Engineer
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? `border-sky-500 ${name}`
                    : `border-transparent ${muted}`
                }`}
              >
                {item.name}
              </button>
            ))}
            <div className="ml-4">
              <ThemeToggle />
            </div>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className={`rounded-md p-2 lg:hidden ${muted}`}
            aria-label="Open menu"
            aria-expanded={isOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[60] bg-black/50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
        )}
        {isOpen && (
          <motion.div
            key="menu"
            className="mobile-menu fixed right-0 top-0 z-[70] flex h-full w-72 max-w-[85vw] flex-col border-l border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="flex h-16 items-center justify-between border-b border-neutral-200 px-5 dark:border-neutral-800">
              <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                Menu
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-md p-2 text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-3">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block w-full border-l-2 px-5 py-3 text-left text-sm font-medium ${
                    isActive(item.href)
                      ? "border-sky-500 text-neutral-900 dark:text-white"
                      : "border-transparent text-neutral-600 dark:text-neutral-400"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="flex justify-end border-t border-neutral-200 p-4 dark:border-neutral-800">
              <ThemeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
