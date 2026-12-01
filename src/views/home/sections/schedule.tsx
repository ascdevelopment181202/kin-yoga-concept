// 📖 Docs: obsidian/frontend/components/home-sections.md

/**
 * Schedule — the live class calendar for the month, from kinyoga.org/schedule.
 *
 * A white band between the deep-mint membership and teacher panels. The header
 * is a 6 | 6 split: copy and legend on the left, the two pricing cards on the
 * right (brand green and mint, so the lime notice below is the only lime
 * surface). The calendar is a Monday-first seven-column grid at `lg`, one week
 * per row, each row rising out of the shared blur as it enters the viewport.
 * Below `lg` it collapses to one stacked card per day, with the weekday written
 * into the card because the column headers are gone.
 *
 * Day cards carry the state: mint for weekdays, deeper mint for the weekend,
 * an accent ring and pill for today, a brand-green fill for a special event and
 * a dashed outline for a day without classes. Session dots read morning (lime with a green ring),
 * evening (green), weekend (green ring) and event (lime on green).
 */

import { RobotText as TextEngine } from "@/components/common/robot-text";

import { Inview } from "@/components/animation/springs/in-view";
import { Button } from "@/components/ui/button";
import type {
  ScheduleContent,
  ScheduleDay,
  SessionKind,
} from "@/data/mocks/home";
import {
  BODY_MOTION,
  ELEMENT_MOTION,
  EYEBROW_MOTION,
  HEADING_MOTION,
} from "@/lib/motion/text-presets";

const DAYS_PER_WEEK = 7;
/** Saturday and Sunday columns, Monday-first. */
const WEEKEND_COLUMNS = new Set([5, 6]);
/** Stagger between week rows that enter together, in ms. */
const ROW_STAGGER = 70;

const DOT: Record<SessionKind, string> = {
  morning: "border border-accent bg-action-secondary",
  evening: "bg-accent",
  weekend: "border border-accent bg-transparent",
  event: "bg-action-secondary",
};

type Cell = { day: ScheduleDay; weekday: string; column: number } | null;

const toWeeks = (content: ScheduleContent): Cell[][] => {
  const cells: Cell[] = [
    ...Array.from({ length: content.leadingBlanks }, () => null),
    ...content.days.map((day, index) => {
      const column = (content.leadingBlanks + index) % DAYS_PER_WEEK;
      return { day, weekday: content.weekdays[column], column };
    }),
  ];
  while (cells.length % DAYS_PER_WEEK !== 0) cells.push(null);
  const weeks: Cell[][] = [];
  for (let i = 0; i < cells.length; i += DAYS_PER_WEEK) {
    weeks.push(cells.slice(i, i + DAYS_PER_WEEK));
  }
  return weeks;
};

const dayCardClass = (day: ScheduleDay, column: number): string => {
  if (day.status === "special") return "bg-accent text-white";
  if (day.status === "closed")
    return "border border-dashed border-border-subtle text-foreground-muted";
  if (day.status === "today") return "bg-background ring-1 ring-accent";
  return WEEKEND_COLUMNS.has(column)
    ? "bg-surface-section-deep"
    : "bg-surface-section";
};

const DayCard = ({
  day,
  weekday,
  column,
}: {
  day: ScheduleDay;
  weekday: string;
  column: number;
}) => {
  const onBrand = day.status === "special";
  return (
    <li
      className={`flex flex-col gap-4 rounded-card p-5 lg:min-h-[13rem] lg:gap-5 lg:p-4 ${dayCardClass(day, column)}`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="flex items-baseline gap-2">
          <span className="text-[2rem] leading-display font-light lg:text-[1.75rem]">
            {day.date}
          </span>
          <span
            className={`text-sm leading-body font-medium uppercase lg:hidden ${onBrand ? "opacity-85" : "text-accent"}`}
          >
            {weekday}
          </span>
        </p>
        {day.status === "today" && (
          <span className="rounded-chip bg-accent px-3 py-2 text-xs leading-body font-medium text-action-primary-foreground">
            Today
          </span>
        )}
        {day.label && (
          <span
            className={`rounded-chip px-3 py-2 text-xs leading-body font-medium ${onBrand ? "bg-action-secondary text-action-secondary-foreground" : "border border-border-subtle"}`}
          >
            {day.label}
          </span>
        )}
      </div>

      {day.sessions.length > 0 && (
        <ul className="flex flex-col gap-3">
          {day.sessions.map((session) => (
            <li
              key={`${session.time}-${session.title}`}
              className={`flex flex-col gap-2 border-t pt-3 first:border-t-0 first:pt-0 ${onBrand ? "border-white/20" : "border-border-subtle"}`}
            >
              <span className="flex items-center gap-2 text-xs leading-body font-medium">
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-full ${DOT[session.kind]}`}
                />
                <span className="text-trim">{session.time}</span>
              </span>
              <span className="text-base leading-body font-light lg:text-[0.9375rem]">
                {session.title}
              </span>
              <span
                className={`text-xs leading-body font-light ${onBrand ? "opacity-85" : "text-foreground-muted"}`}
              >
                {session.price}
              </span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export interface ScheduleProps {
  content: ScheduleContent;
}

export const Schedule = ({ content }: ScheduleProps) => {
  const weeks = toWeeks(content);

  return (
    <section
      id="schedule"
      className="relative bg-background px-5 py-20 md:px-10 lg:py-32"
    >
      {/* Header — 6 | 6: copy + legend, then the two pricing cards. */}
      <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:gap-x-[0.625rem]">
        <div className="flex flex-col gap-6 lg:col-span-6 lg:gap-8">
          <TextEngine
            lazy
            tag="p"
            className="text-sm leading-body font-medium text-accent uppercase"
            {...EYEBROW_MOTION}
          >
            {content.eyebrow}
          </TextEngine>
          <TextEngine
            lazy
            tag="h2"
            className="text-[2.5rem] leading-display font-light md:text-[3rem] lg:text-6xl"
            {...HEADING_MOTION}
          >
            {content.title}
          </TextEngine>
          <TextEngine
            lazy
            tag="p"
            className="text-base leading-body font-light"
            {...BODY_MOTION}
          >
            {content.description}
          </TextEngine>
          <ul className="flex flex-wrap gap-2" aria-label="Legend">
            {content.legend.map((item) => (
              <li
                key={item.kind}
                className={`flex items-center gap-2 rounded-chip border px-4 py-3 text-sm leading-body font-light ${item.kind === "event" ? "border-accent bg-accent text-white" : "border-border-subtle"}`}
              >
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${DOT[item.kind]}`}
                />
                <span className="text-trim">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-[0.625rem] md:grid-cols-2 lg:col-span-6">
          {content.infoCards.map((card, index) => (
            <Inview
              key={card.title}
              {...ELEMENT_MOTION}
              delayIn={index * ROW_STAGGER}
              className={`flex flex-col justify-between gap-8 rounded-card p-6 lg:min-h-[17rem] lg:p-8 ${index === 0 ? "bg-accent text-white" : "bg-surface-section"}`}
            >
              <div className="flex flex-col gap-4">
                <h3 className="text-[1.5rem] leading-display font-light lg:text-[2rem]">
                  {card.title}
                </h3>
                {card.meta && (
                  <p className="text-base leading-body font-medium">
                    {card.meta}
                  </p>
                )}
              </div>
              <p
                className={`text-base leading-body font-light ${index === 0 ? "opacity-85" : "text-foreground-muted"}`}
              >
                {card.body}
              </p>
            </Inview>
          ))}
        </div>
      </div>

      {/* Holiday notice — the section's one lime surface. */}
      <Inview
        {...ELEMENT_MOTION}
        className="mt-10 flex flex-col gap-4 rounded-card border border-action-secondary-border bg-action-secondary p-6 text-action-secondary-foreground lg:mt-16 lg:flex-row lg:items-start lg:justify-between lg:gap-10 lg:p-8"
      >
        <h3 className="text-[1.5rem] leading-display font-light lg:w-[24rem] lg:shrink-0 lg:text-[2rem]">
          {content.notice.title}
        </h3>
        <div className="flex flex-col gap-3 lg:w-[44rem]">
          {content.notice.lines.map((line) => (
            <p key={line} className="text-base leading-body font-light">
              {line}
            </p>
          ))}
        </div>
      </Inview>

      {/* Calendar */}
      <div className="mt-6 flex flex-col gap-[0.625rem] lg:mt-10">
        <ul
          aria-hidden="true"
          className="hidden grid-cols-7 gap-[0.625rem] px-4 pb-2 lg:grid"
        >
          {content.weekdays.map((weekday) => (
            <li
              key={weekday}
              className="text-sm leading-body font-medium text-accent uppercase"
            >
              {weekday}
            </li>
          ))}
        </ul>

        {weeks.map((week, weekIndex) => (
          <Inview
            key={weekIndex}
            {...ELEMENT_MOTION}
            delayIn={(weekIndex % 2) * ROW_STAGGER}
            tag="ul"
            className="grid grid-cols-1 gap-[0.625rem] md:grid-cols-2 lg:grid-cols-7"
          >
            {week.map((cell, cellIndex) =>
              cell ? (
                <DayCard key={cell.day.date} {...cell} />
              ) : (
                <li
                  key={`blank-${weekIndex}-${cellIndex}`}
                  aria-hidden="true"
                  className="hidden lg:block"
                />
              ),
            )}
          </Inview>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4 lg:mt-16">
        <Button href={content.cta.href} variant="primary" className="w-[11.25rem]">
          {content.cta.label}
        </Button>
        <Button
          href="https://kinyoga.org/schedule"
          variant="secondary"
          className="w-[15rem]"
        >
          Book on kinyoga.org
        </Button>
      </div>
    </section>
  );
};
