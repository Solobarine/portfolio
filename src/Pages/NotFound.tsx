import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { to: "/case-studies", label: "Case studies" },
  { to: "/#projects", label: "Projects" },
  { to: "/#skills", label: "Skills" },
];

const NotFound = ({
  title = "Page",
  redirectRoute = "/",
  redirectRouteName = "Home",
}) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-500">
        Error 404
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
        {title} not found
      </h1>
      <p className="mt-5 max-w-md text-neutral-600 dark:text-neutral-300">
        The {title.toLowerCase()} you’re looking for may have been moved or
        deleted.
      </p>

      <Link
        to={redirectRoute}
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-sky-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {redirectRouteName}
      </Link>

      <nav className="mt-16 flex flex-wrap justify-center gap-8 border-t border-neutral-200 pt-8 dark:border-neutral-800">
        {quickLinks.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className="text-sm hover:text-sky-600 hover:underline"
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default NotFound;
