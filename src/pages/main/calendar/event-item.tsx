import { cn } from "@/utils";
import type { EventDisplayInfo } from "@fullcalendar/react";
import React from "react";

export interface CalendarEventItemProps {
  eventInfo: EventDisplayInfo;
}

const CalendarEventItem: React.FC<CalendarEventItemProps> = ({ eventInfo }) => {
  const calendarLevel = (
    eventInfo.event.extendedProps?.calendar || "primary"
  ).toLowerCase();

  // Color mappings
  const colorMap: Record<
    string,
    { bg: string; dot: string; title: string; time: string }
  > = {
    success: {
        bg: "border border-emerald-300/25 bg-emerald-400/10 dark:border-emerald-300/25 dark:bg-emerald-400/10",
        dot: "bg-emerald-300",
        title: "text-emerald-800 dark:text-emerald-200",
        time: "text-emerald-700/80 dark:text-emerald-300/80",
      },
    danger: {
        bg: "border border-red-300/25 bg-red-400/10 dark:border-red-300/25 dark:bg-red-400/10",
        dot: "bg-red-300",
        title: "text-red-800 dark:text-red-200",
        time: "text-red-700/80 dark:text-red-300/80",
      },
    primary: {
      bg: "border border-cyan-300/25 bg-cyan-400/10 dark:border-cyan-300/25 dark:bg-cyan-400/10",
      dot: "bg-cyan-300",
      title: "text-cyan-800 dark:text-cyan-200",
      time: "text-cyan-700/80 dark:text-cyan-300/80",
    },
    warning: {
      bg: "border border-amber-300/25 bg-amber-400/10 dark:border-amber-300/25 dark:bg-amber-400/10",
      dot: "bg-amber-300",
      title: "text-amber-800 dark:text-amber-200",
      time: "text-amber-700/80 dark:text-amber-300/80",
    },
    info: {
      bg: "border border-blue-300/25 bg-blue-400/10 dark:border-blue-300/25 dark:bg-blue-400/10",
      dot: "bg-blue-300",
      title: "text-blue-800 dark:text-blue-200",
      time: "text-blue-700/80 dark:text-blue-300/80",
    },
  };

  const colors =
  colorMap[String(calendarLevel).toLowerCase()] ?? colorMap.success;
  const isTimeGridView =
    !eventInfo.event?.allDay &&
    eventInfo.view?.type &&
    eventInfo.view.type.startsWith("timeGrid");

  if (isTimeGridView) {
    return (
      <div
        dir="ltr"
        className={cn(
          "event-fc-color flex h-full w-full flex-col justify-start overflow-hidden rounded-md p-1 transition-colors sm:rounded-lg sm:p-1.5",
          colors.bg,
        )}
      >
        <div className="flex items-center gap-1 sm:gap-1.5">
          <div
            className={cn(
              "size-1.5 shrink-0 rounded-full sm:size-2",
              colors.dot,
            )}
          />
          <div
            className={cn(
              "truncate text-[11px] leading-tight font-semibold sm:text-xs",
              colors.title,
            )}
          >
            {eventInfo.event.title || ""}
          </div>
        </div>
        {eventInfo.timeText && (
          <div
            className={cn(
              "mt-0.5 truncate ps-2.5 text-[10px] leading-tight font-medium sm:ps-3.5 sm:text-[11px]",
              colors.time,
            )}
          >
            {eventInfo.timeText}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      dir="ltr"
      className={cn(
        "event-fc-color flex items-center rounded-md py-1 ps-1.5 pe-2 transition-colors sm:rounded-lg sm:py-1.5 sm:ps-2.5 sm:pe-3",
        colors.bg,
      )}
    >
      <div
        className={cn(
          "fc-daygrid-event-dot ms-0 me-1 h-2.5 w-1 shrink-0 rounded-full border-none sm:me-2 sm:h-3.5",
          colors.dot,
        )}
      />
      {eventInfo.timeText && (
        <div className="fc-event-time me-1 p-0 text-[10px] font-medium text-slate-600 sm:me-1.5 sm:text-xs dark:text-cyan-200/80">
          {eventInfo.timeText}
        </div>
      )}
      <div className="fc-event-title truncate p-0 text-[11px] font-semibold text-slate-800 sm:text-xs dark:text-cyan-100">
        {eventInfo.event.title || ""}
      </div>
    </div>
  );
};

export default CalendarEventItem;
