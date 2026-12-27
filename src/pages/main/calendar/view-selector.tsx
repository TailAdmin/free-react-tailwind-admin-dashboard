"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown";
import { ChevronDownIcon } from "@/icons";
import { cn } from "@/utils";
import React from "react";
import { createPortal } from "react-dom";
import { CALENDAR_VIEW_OPTIONS } from "./types";

export interface CalendarViewSelectProps {
  currentView: string;
  onViewChange: (viewKey: string) => void;
  portalNode: Element | null;
}

const CalendarViewSelect: React.FC<CalendarViewSelectProps> = ({
  currentView,
  onViewChange,
  portalNode,
}) => {
  const activeOption =
    CALENDAR_VIEW_OPTIONS.find((v) => v.key === currentView) ||
    CALENDAR_VIEW_OPTIONS.find((v) => v.key === "dayGridMonth") ||
    CALENDAR_VIEW_OPTIONS[1];

  if (!portalNode) return null;

  return createPortal(
    <div className="calendar-view-dropdown relative">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <button
              type="button"
              className="group calendar-view-btn flex h-9 w-full min-w-18 items-center justify-center gap-1 rounded-lg border border-cyan-300/20 bg-[#102D4B] ps-2.5 pe-1.5 text-xs font-semibold text-cyan-100 shadow-lg shadow-black/20 transition-all hover:border-cyan-300/50 hover:bg-cyan-400/10 sm:min-w-20 sm:gap-1.5 sm:ps-3 sm:pe-2 sm:text-sm"
            />
          }
        >
          <span className="calendar-view-label">{activeOption.label}</span>
          <ChevronDownIcon className="calendar-view-chevron size-4 transition-transform duration-200 group-data-open:rotate-180 group-data-popup-open:rotate-180 sm:size-4.5" />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          side="bottom"
          sideOffset={6}
          className="calendar-view-menu w-36 max-w-[calc(100vw-32px)] min-w-0 gap-0.5 rounded-xl border border-cyan-300/20 bg-[#0B203B] p-1.5 shadow-2xl shadow-black/50 backdrop-blur-2xl sm:w-38"
        >
          {CALENDAR_VIEW_OPTIONS.map((view) => (
            <DropdownMenuItem
              key={view.key}
              data-view-key={view.key}
              onClick={() => onViewChange(view.key)}
              className={cn(
                "calendar-view-option w-full rounded-lg px-2.5 py-1.5 text-start text-xs text-cyan-100/80 transition-colors hover:bg-cyan-400/10 hover:text-cyan-200 sm:text-sm",
                currentView === view.key
                  ? "bg-cyan-400/15 font-semibold text-cyan-200 ring-1 ring-inset ring-cyan-300/20"
                  : "font-normal",
              )}
            >
              {view.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>,
    portalNode,
  );
};

export default CalendarViewSelect;
