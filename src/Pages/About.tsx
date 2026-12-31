import type { ReactNode } from "react";

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const services = [
  {
    title: "Full-Stack Development",
    description:
      "I build robust, scalable applications using technologies like Ruby on Rails, Laravel, Elixir Phoenix, React, Vue.js, and Nuxt.js, delivering fast, secure, and user-friendly digital experiences.",
    // code brackets
    icon: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  },
  {
    title: "Backend Architecture & APIs",
    description:
      "I design clean, scalable backend systems and REST APIs, often integrating authentication (JWT, OAuth), payment systems (Stripe, NowPayments, Flutterwave), and real-time features like chat and notifications.",
    // server stack
    icon: (
      <>
        <rect x="3" y="4" width="18" height="7" rx="1.5" />
        <rect x="3" y="13" width="18" height="7" rx="1.5" />
        <path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6" />
      </>
    ),
  },
  {
    title: "SaaS Platform Development",
    description:
      "I build SaaS solutions with a focus on multi-tenancy, secure data handling, and seamless user experiences, ranging from management systems to utility service platforms.",
    // layers
    icon: <path d="M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" />,
  },
];

const eyebrow =
  "mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-500";

const About = () => {
  return (
    <section className="px-6 py-24 sm:px-20" id="about">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className={eyebrow}>Profile</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              About Me
            </h2>
          </div>
          <p className="text-lg leading-relaxed opacity-80 lg:col-span-8">
            Hi, I'm <span className="font-semibold">Solomon Akpuru</span>, a
            software engineer focused on building impactful digital products. I
            specialize in backend and full-stack development, with a strong
            track record of designing scalable architectures and developing
            clean, intuitive APIs. I'm deeply committed to continuous growth,
            actively seek out challenging problems, and thrive in environments
            that push me to expand my skills and perspective.
          </p>
        </div>

        <div className="mt-20 border-t border-slate-500/25 pt-16">
          <p className={eyebrow}>Expertise</p>
          <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">
            What I Do
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map(({ title, description, icon }) => (
              <article
                key={title}
                className="rounded-lg border border-slate-500/25 p-7 transition-colors hover:border-sky-500/60"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-md border border-slate-500/25 text-sky-500">
                  <Icon>{icon}</Icon>
                </div>
                <h3 className="mb-3 text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-7 opacity-75">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
