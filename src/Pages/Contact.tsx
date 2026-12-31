import type { FormEvent } from "react";
import { AtSign, Briefcase, Linkedin } from "lucide-react";
import { X } from "../assets/icons/logos";

const EMAIL = "solomonakpuru@gmail.com";

const channels = [
  {
    label: "LinkedIn",
    text: "/in/solomon-akpuru",
    url: "https://linkedin.com/in/solomon-akpuru",
    icon: Linkedin,
  },
  {
    label: "X (Twitter)",
    text: "@SolomonAkpuru",
    url: "https://x.com/SolomonAkpuru",
    icon: X,
  },
  {
    label: "Wellfound",
    text: "/u/solomon-akpuru",
    url: "https://wellfound.com/u/solomon-akpuru",
    icon: Briefcase,
  },
  { label: "Email", text: EMAIL, url: `mailto:${EMAIL}`, icon: AtSign },
  {
    label: "Alternate email",
    text: "solobarine@gmail.com",
    url: "mailto:solobarine@gmail.com",
    icon: AtSign,
  },
];

const field =
  "mt-1.5 w-full rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 dark:border-neutral-600";

// no backend: the form opens a pre-filled draft in the visitor's email app
const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const subject = encodeURIComponent(String(data.get("subject")));
  const body = encodeURIComponent(
    `${data.get("message")}\n\n${data.get("name")}`,
  );
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
};

const Contact = () => {
  return (
    <section
      className="bg-neutral-100 px-6 py-24 dark:bg-neutral-900 sm:px-20"
      id="contact"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
            Contact
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Contact Me
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
            I’m open to collaborations, freelance work, and full-time roles.
            Reach out if you have a question or would like to discuss your web
            development needs.
          </p>

          <ul className="mt-10 divide-y divide-neutral-300 border-y border-neutral-300 dark:divide-neutral-700 dark:border-neutral-700">
            {channels.map(({ label, text, url, icon: Icon }) => (
              <li key={label}>
                <a
                  href={url}
                  target={url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4"
                >
                  <Icon className="h-5 w-5 flex-shrink-0 opacity-70 grayscale" />
                  <span className="w-32 flex-shrink-0 text-sm text-neutral-500 dark:text-neutral-400">
                    {label}
                  </span>
                  <span className="min-w-0 truncate text-sm font-medium group-hover:text-sky-600">
                    {text}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="self-start rounded-lg border border-neutral-200 bg-white p-8 dark:border-neutral-700 dark:bg-neutral-800"
        >
          <h3 className="text-xl font-semibold">Send me a message</h3>
          <label className="mt-6 block text-sm font-medium">
            Name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="mt-4 block text-sm font-medium">
            Subject
            <input name="subject" required className={field} />
          </label>
          <label className="mt-4 block text-sm font-medium">
            Message
            <textarea name="message" required rows={5} className={field} />
          </label>
          <button
            type="submit"
            className="mt-6 w-full rounded-md bg-sky-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800"
          >
            Open in email app
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
