import { planets } from "../Data/Planets/index";

type Props = {
  selected: string | null;
  paused: boolean;
  onSelect: (name: string | null) => void;
  onTogglePause: () => void;
  onExit: () => void;
};

const button =
  "rounded-full border border-white/20 bg-black/50 px-4 py-2 text-sm text-white backdrop-blur-sm hover:bg-white/20";

const SpaceHud = ({
  selected,
  paused,
  onSelect,
  onTogglePause,
  onExit,
}: Props) => {
  const planet = planets.find((p) => p.name === selected);

  return (
    <div
      className="pointer-events-none flex flex-col justify-between p-4"
      style={{ position: "absolute", inset: 0, zIndex: 50 }}
    >
      <div className="pointer-events-auto flex justify-end gap-2">
        <button className={button} onClick={onTogglePause}>
          {paused ? "Resume orbits" : "Pause orbits"}
        </button>
        <button className={button} onClick={onExit}>
          Exit
        </button>
      </div>

      <div className="flex flex-col items-center gap-3">
        {planet ? (
          <div className="pointer-events-auto w-full max-w-sm rounded-2xl border border-white/15 bg-black/70 p-4 text-white backdrop-blur-md sm:self-start">
            <h2 className="text-2xl font-bold">{planet.name}</h2>
            <p className="mt-1 text-sm text-gray-300">{planet.info.fact}</p>
            <p className="mt-3 text-sm text-sky-300">
              {planet.info.distance} from the Sun · year: {planet.info.year}
            </p>
          </div>
        ) : (
          <p className="text-center text-sm text-white/60">
            Drag to rotate · scroll or pinch to zoom · tap a planet
          </p>
        )}

        <div className="pointer-events-auto flex max-w-full gap-2 overflow-x-auto pb-1">
          <button className={button} onClick={() => onSelect(null)}>
            Overview
          </button>
          {planets.map(({ name }) => (
            <button
              key={name}
              className={`${button} ${selected === name ? "!border-sky-400 !text-sky-300" : ""}`}
              onClick={() => onSelect(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpaceHud;
