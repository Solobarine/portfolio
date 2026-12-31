import {
  Fiverr,
  Freelancer,
  GitHub,
  Gmail,
  Upwork,
  X,
} from "../assets/icons/logos";

interface SocialsProps {
  customStyles?: string;
}

const socialLinks = [
  { name: "GitHub", url: "https://github.com/solobarine", icon: GitHub },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/solomon-akpuru",
    icon: "fab fa-linkedin",
  },
  { name: "X", url: "https://x.com/solomonakpuru", icon: X },
  { name: "Email", url: "mailto:solobarine@gmail.com", icon: Gmail },
  {
    name: "Upwork",
    url: "https://www.upwork.com/freelancers/~01d7b0469a7602559b",
    icon: Upwork,
  },
  {
    name: "Fiverr",
    url: "https://www.fiverr.com/solomonakpuru/build-you-a-modern-scalable-and-responsive-web-application",
    icon: Fiverr,
  },
  {
    name: "Freelancer",
    url: "https://www.freelancer.com/u/solobarine",
    icon: Freelancer,
  },
];

const Socials = ({ customStyles = "" }: SocialsProps) => (
  <div className={customStyles}>
    {socialLinks.map(({ name, url, icon: Icon }) => (
      <a
        key={name}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        className="group relative grid place-content-center rounded-md p-2 text-neutral-400 grayscale transition-colors hover:bg-white/10 hover:text-sky-400 focus-visible:text-sky-400"
      >
        {typeof Icon === "string" ? (
          <i className={Icon} aria-hidden="true"></i>
        ) : (
          <Icon className="h-5 w-5" />
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md bg-neutral-900 px-2 py-1 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {name}
        </span>
      </a>
    ))}
  </div>
);

export default Socials;
