import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import caseStudies from "../Data/caseStudies";

const CaseStudies = () => {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-28">
      <header className="mb-14 border-b border-neutral-200 pb-8 dark:border-neutral-800">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
          Selected work
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Case Studies
        </h1>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <Link
            key={study.id}
            to={`/case-studies/${study.id}`}
            className="group flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white transition-colors hover:border-sky-500/60 dark:border-neutral-700 dark:bg-neutral-800"
          >
            <img
              src={study.imageURI}
              alt={study.title}
              className="h-52 w-full bg-neutral-200 object-cover dark:bg-neutral-700"
              loading="lazy"
            />
            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-lg font-semibold">{study.title}</h2>
              <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
                {study.summary}
              </p>
              <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-sky-600 dark:text-sky-400">
                Read case study
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CaseStudies;
