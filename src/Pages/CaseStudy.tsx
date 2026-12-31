import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import caseStudies from "../Data/caseStudies";
import NotFound from "./NotFound";

const BackLink = ({ className = "" }: { className?: string }) => (
  <Link
    to="/case-studies"
    className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${className}`}
  >
    <ArrowLeft className="h-4 w-4" />
    Back to all case studies
  </Link>
);

const CaseStudy = () => {
  const { id } = useParams();
  const caseStudy = caseStudies.find((study) => study.id.toString() === id);

  if (!caseStudy) {
    return (
      <NotFound
        title="Case Study"
        redirectRoute="/case-studies"
        redirectRouteName="Case Studies"
      />
    );
  }

  const sections = [
    { title: "The Challenge", body: caseStudy.challenge },
    { title: "The Solution", body: caseStudy.solution },
    { title: "The Results", body: caseStudy.result },
  ];

  return (
    <div className="min-h-screen pt-14">
      <header className="relative h-96 w-full overflow-hidden">
        <img
          src={caseStudy.imageURI}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/90 via-black/60 to-black/30">
          <div className="mx-auto w-full max-w-4xl px-6 py-12">
            <BackLink className="mb-6 text-white/80 hover:text-white" />
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {caseStudy.title}
            </h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16">
        {[
          ...sections.map(({ title, body }) => ({
            title,
            content: (
              <p className="leading-8 text-neutral-700 dark:text-neutral-300">
                {body}
              </p>
            ),
          })),
          {
            title: "Technologies Used",
            content: (
              <ul className="flex flex-wrap gap-2">
                {caseStudy.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-neutral-200 px-3 py-1 text-sm font-medium dark:border-neutral-700"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            ),
          },
        ].map(({ title, content }) => (
          <section
            key={title}
            className="grid gap-4 border-b border-neutral-200 py-10 first:pt-0 dark:border-neutral-800 md:grid-cols-[12rem_1fr]"
          >
            <h2 className="text-lg font-semibold">{title}</h2>
            {content}
          </section>
        ))}

        <BackLink className="mt-10 text-sky-600 hover:underline dark:text-sky-400" />
      </main>
    </div>
  );
};

export default CaseStudy;
