import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

// The theme lives outside the component, so every toggle on the page
// (desktop nav and mobile menu) always shows the same value.
const listeners = new Set<() => void>();

const readInitialTheme = (): Theme => {
  if (typeof window === "undefined") return "light";
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // storage can be blocked; fall back to the system setting
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const applyTheme = (next: Theme) => {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", next === "dark");
  document.documentElement.style.colorScheme = next;
};

let theme = readInitialTheme();
applyTheme(theme);

const setTheme = (next: Theme) => {
  theme = next;
  applyTheme(next);
  try {
    // saved only when the visitor chooses, so new visitors follow their system
    localStorage.setItem("theme", next);
  } catch {
    // not saved, but the page still switches
  }
  listeners.forEach((notify) => notify());
};

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
};

const ThemeToggle = () => {
  const current = useSyncExternalStore(
    subscribe,
    () => theme,
    (): Theme => "light",
  );
  const next: Theme = current === "dark" ? "light" : "dark";
  const Icon = current === "dark" ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="flex h-9 w-9 items-center justify-center rounded-md border border-neutral-500/30 text-neutral-500 transition-colors hover:border-sky-500/60 hover:text-sky-500"
    >
      <Icon
        className="h-[18px] w-[18px]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </button>
  );
};

export default ThemeToggle;
