import { VerticalTimelineElement } from "react-vertical-timeline-component";
import {
  arrowStyle,
  contentStyle,
  timelineTheme,
} from "../Utils/timeline-styles";

interface SchoolProps {
  id: number;
  institution: string;
  logo: string;
  dateStarted: string;
  dateEnded: string;
  location: string;
  course: string;
  degree: string;
  highlights: string[];
}

const School = ({ data }: { data: SchoolProps }) => {
  return (
    <VerticalTimelineElement
      className={`school ${timelineTheme}`}
      date={`${data.dateStarted} - ${data.dateEnded}`}
      dateClassName="text-neutral-500 dark:text-neutral-400"
      icon={
        <img
          src={data.logo}
          alt={data.institution}
          loading="lazy"
          className="h-full w-full rounded-full object-cover"
        />
      }
      iconStyle={{
        backgroundColor: "#fff",
        boxShadow: "0 0 0 1px #d4d4d4",
        overflow: "hidden",
      }}
      contentStyle={contentStyle}
      contentArrowStyle={arrowStyle}
    >
      <h3 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white">
        {data.institution}
      </h3>
      {/* !m-0 undoes the timeline library's paragraph spacing */}
      <p className="!m-0 !pt-1 !text-sm text-neutral-500 dark:text-neutral-400">
        {data.location}
      </p>
      <div className="mt-4 border-t border-neutral-200 pt-4 dark:border-neutral-700">
        <h4 className="text-base font-semibold text-neutral-800 dark:text-neutral-100">
          {data.course}
        </h4>
        <p className="!m-0 !text-sm text-sky-600 dark:text-sky-400">
          {data.degree}
        </p>
      </div>
      <ul className="mt-4 list-outside list-disc space-y-2 pl-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        {data.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

export default School;
