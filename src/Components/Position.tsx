import { VerticalTimelineElement } from "react-vertical-timeline-component";
import {
  arrowStyle,
  contentStyle,
  timelineTheme,
} from "../Utils/timeline-styles";

interface ExperienceProps {
  id: number;
  company: string;
  website: string;
  logo: string;
  dateStarted: string;
  color?: string;
  dateEnded: string;
  location: string;
  jobTitle: string;
  highlights: string[];
}

const Position = ({ data }: { data: ExperienceProps }) => {
  return (
    <VerticalTimelineElement
      className={timelineTheme}
      date={`${data.dateStarted} - ${data.dateEnded}`}
      dateClassName="text-neutral-500 dark:text-neutral-400"
      icon={
        <img
          src={data.logo}
          alt={data.company}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      }
      iconStyle={{
        overflow: "hidden",
        backgroundColor: data.color ?? "#404040",
        boxShadow: "0 0 0 1px #d4d4d4",
      }}
      contentStyle={contentStyle}
      contentArrowStyle={arrowStyle}
    >
      <h3 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white">
        {data.jobTitle}
      </h3>
      {/* !m-0 undoes the timeline library's paragraph spacing */}
      <p className="!m-0 !pt-1 !text-sm text-neutral-500 dark:text-neutral-400">
        <a
          href={data.website}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-sky-600 hover:underline dark:text-sky-400"
        >
          {data.company}
        </a>{" "}
        · {data.location}
      </p>
      <ul className="mt-4 list-outside list-disc space-y-2 border-t border-neutral-200 pl-4 pt-4 text-sm leading-relaxed text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">
        {data.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

export default Position;
