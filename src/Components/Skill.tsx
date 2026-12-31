const Skill = ({
  name,
  icon,
  image,
}: {
  name: string;
  icon?: string;
  image?: string;
}) => {
  return (
    <div className="flex min-w-[12rem] items-center gap-3 rounded-lg border border-neutral-200 bg-white p-3 transition-colors duration-200 hover:border-sky-500/60 dark:border-neutral-700 dark:bg-neutral-800">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-neutral-100 dark:bg-neutral-900">
        {icon ? (
          <i
            className={`${icon} text-xl text-neutral-600 dark:text-neutral-300`}
            aria-hidden="true"
          ></i>
        ) : (
          <img
            src={
              image || "/placeholder.svg?height=32&width=32&query=skill icon"
            }
            alt=""
            className="h-6 w-6 object-contain"
            loading="lazy"
          />
        )}
      </div>

      <p className="min-w-0 truncate text-sm font-medium text-neutral-800 dark:text-neutral-200">
        {name}
      </p>
    </div>
  );
};

export default Skill;
