import { Link } from "react-router-dom";
import ImageCarousel from "./ImageCaurosel";

interface ProjectProps {
  id: number;
  name: string;
  description: string;
  features: string[];
  images: string[];
  languages: { name: string; icon?: string; image?: string }[];
  frameworksAndTools: { name: string; icon?: string; image?: string }[];
  links: { name: string; link: string }[];
  in_progress: boolean;
  redacted: boolean;
}

const ProjectPreview = ({ data }: { data: ProjectProps }) => {
  return (
    <article className="flex h-full w-full max-w-sm flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white transition-colors duration-200 hover:border-sky-500/60 dark:border-neutral-700 dark:bg-neutral-800">
      <div className="relative">
        <ImageCarousel images={data.images} />
        {data.in_progress && (
          <span className="absolute bottom-3 right-3 z-10 rounded-md bg-neutral-900/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            In progress
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          <Link
            to={`/projects/${data.id}`}
            className="transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            {data.name}
          </Link>
        </h2>
        <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
          {data.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {data.frameworksAndTools.map((tool) => (
            <li
              key={tool.name}
              className="flex items-center gap-1.5 rounded-md border border-neutral-200 px-2 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-300"
            >
              {tool.icon ? (
                <i className={`${tool.icon} text-sm`} aria-hidden="true"></i>
              ) : (
                tool.image && (
                  <img
                    src={tool.image}
                    alt=""
                    className="h-4 w-4 object-contain"
                    loading="lazy"
                  />
                )
              )}
              {tool.name}
            </li>
          ))}
        </ul>

        {/* mt-auto keeps the footer level across cards of different heights */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-5 border-t border-neutral-200 pt-4 dark:border-neutral-700">
            {data.redacted ? (
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                Private project
              </p>
            ) : (
              data.links.map((link) => (
                <a
                  key={link.link}
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-sky-600 hover:underline dark:text-sky-400"
                >
                  {link.name} <span aria-hidden="true">↗</span>
                </a>
              ))
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectPreview;
