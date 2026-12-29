"use client";

import { useTheme } from "@/contexts";
import { useModulePermissions } from "@/hooks/useModulePermissions";
import { isRtl } from "@/i18n/languages";
import type { Locale } from "@/i18n/routing";
import type {
  DateSelectInfo,
  DayCellInfo,
  DayHeaderInfo,
  DayLaneInfo,
  EventClickInfo,
  EventDisplayInfo,
  MoreLinkInfo,
  ToolbarSectionInfo,
} from "@fullcalendar/react";
import FullCalendar, { type CalendarRef } from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import multiMonthPlugin from "@fullcalendar/react/multimonth";
import themePlugin from "@fullcalendar/react/themes/classic";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import { useLocale } from "@/i18n";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import CalendarEventItem from "./event-item";
import CalendarEventModal from "./event-modal";
import {
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from "./icons";
import type { CalendarEvent, EventFormData } from "./types";
import CalendarViewSelect from "./view-selector";

export default function Calendar() {
  const { hasPermission } = useModulePermissions();
  const canCreateEvent = hasPermission("calendar", "can_create");
  const locale = useLocale();
  const isRtlLayout = isRtl(locale as Locale);
  const { theme } = useTheme();

  const [events, setEvents] = useState<CalendarEvent[]>([]);
  useEffect(() => {
  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from("calendar_events")
      .select("id, title, start_date, end_date, calendar")
      .order("start_date", { ascending: true });

    if (error) {
      console.error("Calendar events fetch error:", error);
      return;
    }

    const loadedEvents: CalendarEvent[] = (data ?? []).map((item) => ({
      id: item.id,
      title: item.title,
      start: item.start_date,
      end: item.end_date || undefined,
      extendedProps: {
        calendar: item.calendar,
      },
    }));

    setEvents(loadedEvents);
  };

  fetchEvents();
}, []);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(
    null,
  );
  const [selectedStartDate, setSelectedStartDate] = useState("");
  const [selectedEndDate, setSelectedEndDate] = useState("");
  const [currentView, setCurrentView] = useState("dayGridMonth");
  const [portalNode, setPortalNode] = useState<Element | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const calendarRef = useRef<CalendarRef>(null);
  const calendarContainerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleViewChange = (viewKey: string) => {
    setCurrentView(viewKey);
    calendarRef.current?.getApi()?.changeView(viewKey);
  };

  const handleOpenAddModal = () => {
    const currentDate = new Date();
    const yyyy = currentDate.getFullYear();
    const mm = String(currentDate.getMonth() + 1).padStart(2, "0");
    const dd = String(currentDate.getDate()).padStart(2, "0");
    const combineDate = `${yyyy}-${mm}-${dd}`;

    setSelectedEvent(null);
    setSelectedStartDate(combineDate);
    setSelectedEndDate(combineDate);
    setIsOpen(true);
  };

  const handleDateSelect = (selectInfo: DateSelectInfo) => {
    if (!canCreateEvent) {
      return;
    }

    const startStr = selectInfo.startStr
      ? selectInfo.startStr.split("T")[0]
      : "";
    const endStr = selectInfo.endStr
      ? selectInfo.endStr.split("T")[0]
      : startStr;

    setSelectedEvent(null);
    setSelectedStartDate(startStr);
    setSelectedEndDate(endStr);
    setIsOpen(true);
  };

  const handleEventClick = (clickInfo: EventClickInfo) => {
    const event = clickInfo.event;

    if (event.url) {
      window.open(event.url);
      clickInfo.jsEvent?.preventDefault();
      return;
    }

    if (!hasPermission("calendar", "can_edit")) {
      return;
    }

    const startStr = event.startStr ? event.startStr.split("T")[0] : "";
    const endStr = event.endStr ? event.endStr.split("T")[0] : startStr;

    setSelectedEvent({
      id: event.id,
      title: event.title,
      start: event.startStr,
      end: event.endStr,
      extendedProps: { calendar: event.extendedProps?.calendar || "Primary" },
    });

    setSelectedStartDate(startStr);
    setSelectedEndDate(endStr);
    setIsOpen(true);
  };

  

const handleSaveEvent = async (formData: EventFormData) => {
  const titleVal =
    formData.title.trim() || (selectedEvent ? "Event" : "New Event");
  const startDateVal = formData.start;
  const endDateVal = formData.end || startDateVal;
  const levelVal = formData.level || "Primary";

  if (selectedEvent) {
    const { data, error } = await supabase
      .from("calendar_events")
      .update({
        title: titleVal,
        start_date: startDateVal,
        end_date: endDateVal,
        calendar: levelVal,
        updated_at: new Date().toISOString(),
      })
      .eq("id", selectedEvent.id)
      .select()
      .single();

    if (error) {
      console.error("Calendar event update error:", error);
      window.alert("Unable to update event. Please try again.");
      return;
    }

    setEvents((prevEvents) =>
      prevEvents.map((ev) =>
        String(ev.id) === String(selectedEvent.id)
          ? {
              id: data.id,
              title: data.title,
              start: data.start_date,
              end: data.end_date || undefined,
              extendedProps: { calendar: data.calendar },
            }
          : ev,
      ),
    );
  } else {
    const { data, error } = await supabase
      .from("calendar_events")
      .insert({
        title: titleVal,
        start_date: startDateVal,
        end_date: endDateVal,
        calendar: levelVal,
      })
      .select()
      .single();

    if (error) {
      console.error("Calendar event insert error:", error);
      window.alert("Unable to save event. Please try again.");
      return;
    }

    setEvents((prevEvents) => [
      ...prevEvents,
      {
        id: data.id,
        title: data.title,
        start: data.start_date,
        end: data.end_date || undefined,
        allDay: true,
        extendedProps: { calendar: data.calendar },
      },
    ]);
  }

  setIsOpen(false);
};

const handleDeleteEvent = async (event: CalendarEvent) => {
  const { error } = await supabase
    .from("calendar_events")
    .delete()
    .eq("id", event.id);

  if (error) {
    console.error("Calendar event delete error:", error);
    window.alert("Unable to delete event. Please try again.");
    return;
  }

  setEvents((prevEvents) =>
    prevEvents.filter((ev) => String(ev.id) !== String(event.id))
  );

  setIsOpen(false);
  setSelectedEvent(null);
};

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const frameId = requestAnimationFrame(() => {
      const el = calendarContainerRef.current?.querySelector(
        ".ta-toolbar-section:last-child",
      );
      if (el) {
        setPortalNode(el);
      }
    });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", checkMobile);
    };
  }, [isRtlLayout]);

  return (
    <div
      className="overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#0B203B] shadow-[0_10px_35px_rgba(0,0,0,0.25)]"
      data-color-scheme={theme}
    >
      <div
        className={`custom-calendar relative ${currentView === "multiMonthYear" ? "fc-multimonth" : ""}`}
        data-color-scheme={theme}
        ref={calendarContainerRef}
      >
        <FullCalendar
          key={isRtlLayout ? "rtl" : "ltr"}
          ref={calendarRef}
          className="gap-0!"
          plugins={[
            themePlugin,
            dayGridPlugin,
            timeGridPlugin,
            interactionPlugin,
            multiMonthPlugin,
          ]}
          initialView="dayGridMonth"
          direction={isRtlLayout ? "rtl" : "ltr"}
          // Toolbar Header configuration
          headerToolbar={{
            start: canCreateEvent
            ? "prev,next addEventButton"
            : "prev,next",
            center: "title",
            end: "",
          }}
          headerToolbarClass="sticky top-0! z-20! bg-[#0B203B]! border-b! border-cyan-300/15! shadow-lg! shadow-black/25! flex-wrap! flex-row! items-center justify-between gap-3 sm:gap-4 [padding-inline:16px]! sm:[padding-inline:24px]! pt-4 sm:pt-6 pb-3 sm:pb-4"
          toolbarTitleClass="text-base! sm:text-lg! font-semibold! text-cyan-100!"
          toolbarSectionClass={(info: ToolbarSectionInfo) => {
            if (info.name === "start") {
              return "ta-toolbar-section ta-toolbar-start order-2 flex w-full items-center justify-between sm:order-1 sm:w-auto sm:justify-start gap-2";
            }
            if (info.name === "center") {
              return "ta-toolbar-section ta-toolbar-center order-1 flex items-center justify-start sm:order-2 sm:justify-center";
            }
            if (info.name === "end") {
              return "ta-toolbar-section ta-toolbar-end order-1 flex items-center justify-end sm:order-3 sm:justify-end";
            }
            return "ta-toolbar-section";
          }}
          buttonGroupClass="gap-2"
          buttons={{
            prev: {
              iconContent: () => (
                <ChevronLeftIcon className="size-5 bg-transparent text-cyan-300 sm:size-6 rtl:rotate-180" />
              ),
              className:
                "flex size-9! sm:size-10! p-0! items-center justify-center! rounded-lg! border! border-cyan-300/20! bg-[#102D4B]! text-cyan-200! transition-all! hover:border-cyan-300/50! hover:bg-cyan-400/10! focus:shadow-none! active:bg-cyan-400/15!",
            },
            next: {
              iconContent: () => (
                <ChevronRightIcon className="size-5 bg-transparent text-cyan-300 sm:size-6 rtl:rotate-180" />
              ),
              className:
                "flex size-9! sm:size-10! p-0! items-center justify-center! rounded-lg! border! border-cyan-300/20! bg-[#102D4B]! text-cyan-200! transition-all! hover:border-cyan-300/50! hover:bg-cyan-400/10! focus:shadow-none! active:bg-cyan-400/15!",
            },
            addEventButton: {
              text: "Add Event +",
              click: () => handleOpenAddModal(),
              className:
                "rounded-lg! border! border-cyan-300/30! bg-gradient-to-r! from-[#087EAA]! to-[#1765B5]! px-3! sm:px-4! py-2! sm:py-2.5! text-xs! sm:text-sm! font-semibold! text-white! shadow-[0_0_15px_rgba(39,217,242,0.12)]! transition-all! hover:border-cyan-200/60! hover:from-[#0999C4]! hover:to-[#2879D0]! focus:shadow-none! w-auto!",
            },
          }}
          // View configurations
          views={{
            multiMonthYear: {
              multiMonthMaxColumns: 3,
              singleMonthClass: "fc-multimonth",
              tableClass:
                "overflow-visible! border-0! sm:border! sm:border-cyan-300/15! rounded-none! sm:rounded-lg! mt-0! bg-[#0B203B]!",
              singleMonthHeaderClass:
                "mb-0! border-b! border-cyan-300/15! bg-[#0B203B]!",
              tableHeaderClass:
                "mb-0! rounded-none! sm:rounded-t-lg! border-b! border-cyan-300/15! bg-[#102D4B]!",
              tableBodyClass: "mt-0!",
              singleMonthMinWidth: 280,
              showNonCurrentDates: true,
              singleMonthHeaderInnerClass:
                "text-sm font-semibold! text-cyan-100!",
              dayHeaderRowClass: "fc-multimonth-day-header-row",
              dayHeaderInnerClass: (data: DayHeaderInfo) =>
              data.inPopover
                ? "text-sm! font-semibold! text-white!"
                : "px-1! py-2! sm:px-3! sm:py-3! md:px-5! md:py-4! text-xs! sm:text-sm! font-semibold! text-white! uppercase!",
              dayCellClass: (data: DayCellInfo) => {
                if (data.inPopover) return "bg-transparent! p-3!";
                let cls = "relative! p-0.5 sm:p-1!";
                if (data.isToday)
                  cls +=
                    " isolate rounded-sm! bg-cyan-400/15! font-semibold! text-cyan-300! ring-1! ring-inset! ring-cyan-300/30!";
                if (data.isOther)
                  cls += " bg-[#081B31]/40! text-slate-500!";
                return cls;
              },
              dayCellInnerClass: (data: DayCellInfo) =>
                data.inPopover
                  ? "flex custom-scrollbar max-h-60 flex-col gap-1.5 overflow-y-auto"
                  : "h-0 max-h-0 overflow-hidden invisible",
              dayCellTopInnerClass:
                "text-xs! sm:text-sm! font-medium! text-cyan-100!",
              dayMaxEvents: 0,
              moreLinkClass:
                "border-0! bg-transparent! p-0! hover:bg-transparent! focus:outline-none",
              rowMoreLinkClass:
                "absolute! -top-0.5! sm:-top-1! start-0.5! z-10! border-0! bg-transparent! p-0!",
              rowMoreLinkInnerClass: "overflow-visible!",
              moreLinkContent() {
                return (
                  <span>
                    <BookmarkIcon className="size-4.5 text-cyan-300 sm:size-5.5" />
                  </span>
                );
              },
            },
            dayGridMonth: {
              dayMaxEvents: isMobile ? 0 : 2,
              dayHeaderAlign: (data: { inPopover: boolean }) =>
                data.inPopover ? "start" : "center",
              dayHeaderClass: (data: DayHeaderInfo) =>
              data.inPopover
                ? "relative! border-b! border-white/10! bg-[#193657]! px-4! py-3! text-start!"
                : "border-x-0! border-t! border-white/10! bg-[#193657]!",
              dayHeaderInnerClass: (data: DayHeaderInfo) =>
              data.inPopover
                ? "text-sm! font-semibold! text-white!"
                : "px-1! py-2! sm:px-3! sm:py-3! md:px-5! md:py-4! text-xs! sm:text-sm! font-semibold! text-white! uppercase!",
              dayCellClass: (data: DayCellInfo) => {
              if (data.inPopover) return "bg-[#193657]! p-3!";
              return `bg-[#0B203B]! p-1! sm:p-2! ${
              data.isToday
                ? "bg-cyan-400/15! ring-1! ring-inset! ring-cyan-300/30! shadow-inner!"
                : ""
            }`;
            },
              dayCellTopInnerClass:
                "text-xs! sm:text-sm! font-medium! text-white/90!",
              dayCellInnerClass: (data: DayCellInfo) => {
                if (data.inPopover)
                  return "flex custom-scrollbar max-h-60 flex-col gap-1.5 overflow-y-auto";
                if (isMobile) return "h-0 max-h-0 overflow-hidden invisible";
                return data.isToday ? "rounded-sm!" : "";
              },
              rowMoreLinkClass: isMobile
                ? "absolute! -top-1! -start-0.5! z-10! border-0! bg-transparent! p-0!"
                : "",
              rowMoreLinkInnerClass: isMobile ? "overflow-visible!" : "",
              moreLinkClass:
                "border-0! bg-transparent! p-0! hover:bg-transparent! focus:outline-none",
              moreLinkContent(args: MoreLinkInfo) {
                if (isMobile) {
                  return (
                    <span>
                      <BookmarkIcon className="size-4.5 text-cyan-300 sm:size-5.5" />
                    </span>
                  );
                }
                return (
                <span className="fc-more-link-badge inline-flex items-center rounded-md border border-cyan-300/20 bg-cyan-400/10 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-300 transition-colors hover:bg-cyan-400/20 sm:px-2 sm:text-xs">
                  +{args.num} more
                </span>
              );
              },
            },
            timeGridWeek: {
              slotDuration: "01:00:00",
              slotMinHeight: 56,
              allDaySlot: true,
              dayMaxEvents: isMobile ? 0 : undefined,
              moreLinkClass:
                "border-0! bg-transparent! p-0! hover:bg-transparent! focus:outline-none",
              rowMoreLinkClass: isMobile
                ? "absolute! -top-1! -start-0.5! z-10! border-0! bg-transparent! p-0!"
                : "",
              rowMoreLinkInnerClass: isMobile ? "overflow-visible!" : "",
              moreLinkContent: isMobile
              ? () => (
                  <span>
                    <BookmarkIcon className="size-4.5 text-cyan-300 sm:size-5.5" />
                  </span>
                )
              : undefined,
              dayHeaderContent: (arg: DayHeaderInfo) => {
                const weekday = new Intl.DateTimeFormat(locale, {
                  weekday: "short",
                })
                  .format(arg.date)
                  .toUpperCase();
                const day = new Intl.DateTimeFormat(locale, {
                  day: "numeric",
                }).format(arg.date);
                return `${weekday} - ${day}`;
              },
              dayHeaderClass: (data: DayHeaderInfo) =>
              `border-b! border-cyan-300/15! bg-[#102D4B]! ${
                data.isToday ? "bg-cyan-400/15! ring-1! ring-inset! ring-cyan-300/30!" : ""
              }`,
              dayHeaderInnerClass: (data: DayHeaderInfo) =>
              `px-1.5! sm:px-3! py-2.5! sm:py-3.5! text-center! text-[11px]! sm:text-xs! font-semibold! text-cyan-100! uppercase! ${
                data.isToday ? "text-cyan-300! font-bold!" : ""
              }`,
              slotHeaderDividerClass:
                "border-e! border-s-0! border-y-0! border-cyan-300/10!",
              slotHeaderClass:
                "px-2! sm:px-3! py-1.5! sm:py-2! text-start! text-[11px]! sm:text-xs! font-medium! text-cyan-100/70!",
              slotLaneClass: "border-cyan-300/10! bg-[#0B203B]!",
              dayLaneClass: (data: DayLaneInfo) =>
              `border-cyan-300/10! ${
                data.isToday ? "bg-cyan-400/5!" : ""
              }`,
              allDayDividerClass:
                "border-b! border-t-0! border-x-0! border-cyan-300/15! p-0! bg-[#0B203B]!",
              allDayHeaderClass:
                "border-0! border-b! border-cyan-300/15! bg-[#0B203B]! text-[11px]! sm:text-xs! font-semibold! text-cyan-200!",
            },
            timeGridDay: {
              slotDuration: "00:30:00",
              slotMinHeight: 48,
              allDaySlot: true,
              dayMaxEvents: isMobile ? 0 : undefined,
              moreLinkClass:
                "border-0! bg-transparent! p-0! hover:bg-transparent! focus:outline-none",
              rowMoreLinkClass: isMobile
                ? "absolute! -top-1! -start-0.5! z-10! border-0! bg-transparent! p-0!"
                : "",
              rowMoreLinkInnerClass: isMobile ? "overflow-visible!" : "",
              moreLinkContent: isMobile
              ? () => (
                  <span>
                    <BookmarkIcon className="size-4.5 text-cyan-300 sm:size-5.5" />
                  </span>
                )
              : undefined,
              dayHeaderContent: (arg: DayHeaderInfo) => {
                const weekday = new Intl.DateTimeFormat(locale, {
                  weekday: "short",
                })
                  .format(arg.date)
                  .toUpperCase();
                const day = new Intl.DateTimeFormat(locale, {
                  day: "numeric",
                }).format(arg.date);
                return `${weekday} - ${day}`;
              },
              dayHeaderClass: (data: DayHeaderInfo) =>
              `border-b! border-cyan-300/15! bg-[#102D4B]! ${
                data.isToday ? "bg-cyan-400/15! ring-1! ring-inset! ring-cyan-300/30!" : ""
              }`,
              dayHeaderInnerClass: (data: DayHeaderInfo) =>
              `px-1.5! sm:px-3! py-2.5! sm:py-3.5! text-center! text-[11px]! sm:text-xs! font-semibold! text-cyan-100! uppercase! ${
                data.isToday ? "text-cyan-300! font-bold!" : ""
              }`,
              slotHeaderDividerClass:
                "border-e! border-s-0! border-y-0! border-cyan-300/10!",
              slotHeaderClass:
                "px-2! sm:px-3! py-1.5! sm:py-2! text-start! text-[11px]! sm:text-xs! font-medium! text-cyan-100/70!",
              slotLaneClass: "border-cyan-300/10! bg-[#0B203B]!",
              dayLaneClass: (data: DayLaneInfo) =>
              `border-cyan-300/10! ${
                data.isToday ? "bg-cyan-400/5!" : ""
              }`,
              allDayDividerClass:
                "border-b! border-t-0! border-x-0! border-cyan-300/15! p-0! bg-[#0B203B]!",
              allDayHeaderClass:
                "border-0! border-b! border-cyan-300/15! bg-[#0B203B]! text-xs! font-semibold! text-cyan-200!",
            },
          }}
          // Body configuration
          height="auto"
          borderless={true}
          viewClass="border-t! border-b-0! border-x-0! border-white/10! bg-[#102746]!"
          tableHeaderClass="border-0! bg-[#193657]!"
          dayHeaderDividerClass="border-b! border-t-0! border-x-0! border-white/10! p-0! bg-transparent!"
          slotMinHeight={56}
          slotHeaderDividerClass="border-e! border-s-0! border-y-0! border-gray-200! dark:border-gray-800!"
          allDayDividerClass="border-b! border-t-0! border-x-0! border-white/10! p-0! bg-transparent!"
          eventClass="focus:shadow-none"
          nowIndicator={false}
          columnEventClass="bg-transparent! border-0! p-1! shadow-none! hover:shadow-none! focus:outline-none"
          columnEventInnerClass="p-0! border-0! bg-transparent! h-full"
          tableHeaderSticky={true}
          tableClass="overflow-hidden bg-transparent!"
          rowEventClass="bg-transparent! border-0! px-1! py-0.5! shadow-none! hover:shadow-none! focus:outline-none"
          rowEventInnerClass="p-0! border-0! bg-transparent!"
          popoverFormat={{ month: "short", day: "numeric", year: "numeric" }}
          popoverClass="z-99999! w-72 max-w-[calc(100vw-32px)] overflow-hidden rounded-2xl border border-white/10 bg-[#102746] shadow-2xl shadow-black/40"
          popoverCloseClass="absolute end-3 top-2.5 flex size-7 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/15 hover:text-white focus:outline-none"
          popoverCloseContent={() => <CloseIcon className="size-4" />}
          datesSet={(arg) => {
            setCurrentView(arg.view.type);
            requestAnimationFrame(() => {
              const chunk = calendarContainerRef.current?.querySelector(
                ".ta-toolbar-section:last-child",
              );
              if (chunk) {
                setPortalNode(chunk);
              }
            });
          }}
          selectable={true}
          events={events}
          select={handleDateSelect}
          eventClick={handleEventClick}
          eventContent={(eventInfo: EventDisplayInfo) => (
            <CalendarEventItem eventInfo={eventInfo} />
          )}
        />

        <CalendarViewSelect
          currentView={currentView}
          onViewChange={handleViewChange}
          portalNode={portalNode}
        />
      </div>

      <CalendarEventModal
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        selectedEvent={selectedEvent}
        initialStartDate={selectedStartDate}
        initialEndDate={selectedEndDate}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
        canDelete={hasPermission("calendar", "can_delete")}
      />
    </div>
  );
}
