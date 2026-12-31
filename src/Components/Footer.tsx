import { Linkedin } from "lucide-react";
import {
  Fiverr,
  Freelancer,
  GitHub,
  Gmail,
  Upwork,
  X,
} from "../assets/icons/logos";

const socialLinks = [
  { name: "GitHub", url: "https://github.com/solobarine", icon: GitHub },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/solomon-akpuru",
    icon: Linkedin,
  },
  { name: "Twitter", url: "https://x.com/solomonakpuru", icon: X },
  { name: "Email", url: "mailto:solobarine@gmail.com", icon: Gmail },
  {
    name: "Upwork",
    url: "https://www.upwork.com/freelancers/~01d7b0469a7602559b",
    icon: Upwork,
  },
  { name: "Fiverr", url: "https://www.fiverr.com/solomonakpuru", icon: Fiverr },
  {
    name: "Freelancer",
    url: "https://www.freelancer.com/u/solobarine",
    icon: Freelancer,
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold tracking-tight">
              Solomon Akpuru
            </p>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              Software Engineer
            </p>
          </div>

          <ul className="flex flex-wrap gap-2">
            {socialLinks.map(({ name, url, icon: Icon }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200 opacity-70 grayscale transition hover:border-sky-500/60 hover:opacity-100 dark:border-neutral-700"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 border-t border-neutral-200 pt-6 text-sm text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
          © {currentYear} Solomon Akpuru. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
