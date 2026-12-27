"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import flatpickr from "flatpickr";
import React, { useEffect, useRef, useState } from "react";
import { CloseIcon } from "./icons";
import type { CalendarEvent, EventFormData } from "./types";

export interface CalendarEventModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onClose?: () => void;
  selectedEvent: CalendarEvent | null;
  initialStartDate?: string;
  initialEndDate?: string;
  onSave: (data: EventFormData) => void;
  onDelete?: (event: CalendarEvent) => void;
  canDelete?: boolean;
}

const EVENT_COLORS = [
  "Danger",
  "Success",
  "Warning",
] as const;

export default function CalendarEventModal({
  isOpen,
  onOpenChange,
  onClose,
  selectedEvent,
  initialStartDate = "",
  initialEndDate = "",
    onSave,
  onDelete,
  canDelete = false,
}: CalendarEventModalProps) {
  const [eventTitle, setEventTitle] = useState("");
  const [eventStartDate, setEventStartDate] = useState("");
  const [eventEndDate, setEventEndDate] = useState("");
  const [eventLevel, setEventLevel] = useState("Success");

  const startDateInputRef = useRef<HTMLInputElement>(null);
  const endDateInputRef = useRef<HTMLInputElement>(null);
  const startPickerRef = useRef<flatpickr.Instance | null>(null);
  const endPickerRef = useRef<flatpickr.Instance | null>(null);

  const [prevSyncState, setPrevSyncState] = useState({
    selectedEvent,
    initialStartDate,
    initialEndDate,
    isOpen,
  });

  if (
    prevSyncState.selectedEvent !== selectedEvent ||
    prevSyncState.initialStartDate !== initialStartDate ||
    prevSyncState.initialEndDate !== initialEndDate ||
    prevSyncState.isOpen !== isOpen
  ) {
    setPrevSyncState({
      selectedEvent,
      initialStartDate,
      initialEndDate,
      isOpen,
    });
    if (selectedEvent) {
      setEventTitle((selectedEvent.title as string) || "");
      const startStr =
        typeof selectedEvent.start === "string"
          ? selectedEvent.start.split("T")[0]
          : selectedEvent.start instanceof Date
            ? selectedEvent.start.toISOString().split("T")[0]
            : "";
      const endStr =
        typeof selectedEvent.end === "string"
          ? selectedEvent.end.split("T")[0]
          : selectedEvent.end instanceof Date
            ? selectedEvent.end.toISOString().split("T")[0]
            : "";
      setEventStartDate(startStr);
      setEventEndDate(endStr || startStr);
      setEventLevel(selectedEvent.extendedProps?.calendar || "Success");
    } else {
      setEventTitle("");
      setEventStartDate(initialStartDate);
      setEventEndDate(initialEndDate || initialStartDate);
      setEventLevel("Success");
    }
  }

  const initialDatesRef = useRef({ eventStartDate, eventEndDate });

  useEffect(() => {
    initialDatesRef.current = { eventStartDate, eventEndDate };
  }, [eventStartDate, eventEndDate]);

  // Initialize and tear down flatpickr instances when modal is open
  useEffect(() => {
    if (!isOpen) {
      if (startPickerRef.current) {
        startPickerRef.current.destroy();
        startPickerRef.current = null;
      }
      if (endPickerRef.current) {
        endPickerRef.current.destroy();
        endPickerRef.current = null;
      }
      return;
    }

    const prevArrowSvg =
      '<svg class="stroke-current rtl:rotate-180" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 15L7.5 10L12.5 5" stroke="" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const nextArrowSvg =
      '<svg class="stroke-current rtl:rotate-180" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.5 15L12.5 10L7.5 5" stroke="" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    const timer = setTimeout(() => {
      if (startDateInputRef.current && !startPickerRef.current) {
        const fp = flatpickr(startDateInputRef.current, {
          dateFormat: "Y-m-d",
          defaultDate: initialDatesRef.current.eventStartDate || undefined,
          monthSelectorType: "static",
          static: false,
          clickOpens: true,
          prevArrow: prevArrowSvg,
          nextArrow: nextArrowSvg,
          onChange: (_dates, dateStr) => {
            setEventStartDate(dateStr);
          },
        });
        startPickerRef.current = Array.isArray(fp) ? fp[0] : fp;
      }

      if (endDateInputRef.current && !endPickerRef.current) {
        const fp = flatpickr(endDateInputRef.current, {
          dateFormat: "Y-m-d",
          defaultDate: initialDatesRef.current.eventEndDate || undefined,
          monthSelectorType: "static",
          static: false,
          clickOpens: true,
          prevArrow: prevArrowSvg,
          nextArrow: nextArrowSvg,
          onChange: (_dates, dateStr) => {
            setEventEndDate(dateStr);
          },
        });
        endPickerRef.current = Array.isArray(fp) ? fp[0] : fp;
      }
    }, 10);

    return () => {
      clearTimeout(timer);
      if (startPickerRef.current) {
        startPickerRef.current.destroy();
        startPickerRef.current = null;
      }
      if (endPickerRef.current) {
        endPickerRef.current.destroy();
        endPickerRef.current = null;
      }
    };
  }, [isOpen]);

  // Keep flatpickr dates in sync if eventStartDate/eventEndDate changes externally
  useEffect(() => {
    if (startPickerRef.current && eventStartDate) {
      startPickerRef.current.setDate(eventStartDate, false);
    }
  }, [eventStartDate]);

  useEffect(() => {
    if (endPickerRef.current && eventEndDate) {
      endPickerRef.current.setDate(eventEndDate, false);
    }
  }, [eventEndDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const titleVal =
      eventTitle.trim() || (selectedEvent ? "Event" : "New Event");
    const startDateVal = eventStartDate;
    const endDateVal = eventEndDate || startDateVal;
    const levelVal = eventLevel || "Primary";

    onSave({
      title: titleVal,
      start: startDateVal,
      end: endDateVal,
      level: levelVal,
    });
  };

  const handleClose = () => {
    onOpenChange?.(false);
    onClose?.();
  };
const handleDelete = () => {
  if (!selectedEvent || !onDelete) return;

  const confirmed = window.confirm(
    "Are you sure you want to delete this event?"
  );

  if (confirmed) {
    onDelete(selectedEvent);
  }
};
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        onOpenChange?.(open);
        if (!open) {
          onClose?.();
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="overflow-visible border-none bg-transparent p-0 shadow-none sm:max-w-175"
      >
        <Card className="relative w-full rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-[#123453] via-[#0B2542] to-[#071A33] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-11">
          {/* Top-end circular close button (Figma large design) */}
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="absolute inset-e-6 top-6 hidden size-11 rounded-full border border-cyan-300/20 bg-cyan-400/5 text-cyan-200 transition-all hover:border-cyan-300/50 hover:bg-cyan-400/15 hover:text-cyan-100 sm:flex"
              >
                <CloseIcon className="size-6" />
                <span className="sr-only">Close</span>
              </Button>
            }
          />

          {/* Title and subtitle */}
            <div className="flex flex-col gap-2">
              <DialogTitle className="text-title-lg leading-8 font-semibold text-cyan-100 sm:text-2xl">
              </DialogTitle>

              <DialogDescription className="text-sm leading-5 font-normal text-cyan-100/60">
                Plan your next big moment: schedule or edit an event to stay on
                track
              </DialogDescription>
            </div>

          {/* Form fields */}
          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5 sm:mt-8 sm:space-y-6"
          >
            {/* Event Title */}
            <div>
              <Label
                htmlFor="event-title"
                className="mb-1.5 block text-sm font-medium text-cyan-100/85"
              >
                Event Title
              </Label>
              
                <Input
                  id="event-title"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  className="h-11 rounded-[10px] border-cyan-300/20 bg-[#071A33]/70 text-cyan-50 placeholder:text-cyan-100/35 transition-all focus-visible:border-cyan-300/50 focus-visible:ring-cyan-400/30"
                />

                </div>

            {/* Event Color */}
            <div>
              <Label className="mb-3 block text-sm font-medium text-cyan-100/85 sm:mb-4">
                Event Color
              </Label>
              <RadioGroup
                value={eventLevel}
                onValueChange={(val) => setEventLevel(val)}
                className="flex flex-wrap items-center gap-4 sm:gap-5"
              >
                {EVENT_COLORS.map((color) => {
                const colorLabels = {
                  Danger: "Urgent",
                  Success: "Routine",
                  Warning: "Medium",
                } as const;

                return (
                  <div key={color} className="flex items-center gap-2">
                    <RadioGroupItem
                      value={color}
                      id={`modal-color-${color.toLowerCase()}`}
                      className={`border-2 transition-all ${
                        color === "Danger"
                          ? "border-red-400/50 text-red-400 data-[state=checked]:border-red-400 data-[state=checked]:bg-red-400/15"
                          : color === "Success"
                            ? "border-emerald-400/50 text-emerald-400 data-[state=checked]:border-emerald-400 data-[state=checked]:bg-emerald-400/15"
                            : "border-amber-400/50 text-amber-400 data-[state=checked]:border-amber-400 data-[state=checked]:bg-amber-400/15"
                      }`}
                    />
                    <Label
                      htmlFor={`modal-color-${color.toLowerCase()}`}
                      className={`cursor-pointer text-sm font-medium transition-colors ${
                        color === "Danger"
                          ? "text-red-300 hover:text-red-200"
                          : color === "Success"
                            ? "text-emerald-300 hover:text-emerald-200"
                            : "text-amber-300 hover:text-amber-200"
                      }`}
                   >
                      {colorLabels[color]}
                    </Label>
                  </div>
                );
              })}
              </RadioGroup>
            </div>

            {/* Enter Start Date */}
            <div>
              <Label
                htmlFor="event-start-date"
                className="mb-1.5 block text-sm font-medium text-cyan-100/85"
              >
                Enter Start Date
              </Label>
              <Input
                ref={startDateInputRef}
                id="event-start-date"
                placeholder="dd/mm/yyyy"
                value={eventStartDate}
                onChange={(e) => setEventStartDate(e.target.value)}
                className="h-11 rounded-[10px] border-cyan-300/20 bg-[#071A33]/70 text-cyan-50 placeholder:text-cyan-100/35 transition-all focus-visible:border-cyan-300/50 focus-visible:ring-cyan-400/30"
              />

            </div>

            {/* Enter End Date */}
            <div>
              <Label
                htmlFor="event-end-date"
                className="mb-1.5 block text-sm font-medium text-cyan-100/85"
              >
                Enter End Date
              </Label>    
              <Input
                ref={endDateInputRef}
                id="event-end-date"
                placeholder="dd/mm/yyyy"
                value={eventEndDate}
                onChange={(e) => setEventEndDate(e.target.value)}
                className="h-11 rounded-[10px] border-cyan-300/20 bg-[#071A33]/70 text-cyan-50 placeholder:text-cyan-100/35 transition-all focus-visible:border-cyan-300/50 focus-visible:ring-cyan-400/30"
              />

            </div>

            {/* Action buttons (Small: 2 columns full-width, Large: right-aligned) */}
            <div className="grid grid-cols-2 gap-3 pt-2 sm:flex sm:justify-end sm:pt-4">
              {selectedEvent && canDelete && onDelete && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleDelete}
                  className="col-span-2 h-11 w-full rounded-[10px] border border-red-400/40 bg-red-500/10 px-5 py-3 text-red-300 hover:bg-red-500/20 hover:text-red-200 sm:col-span-1 sm:w-auto"
                >
                  Delete
                </Button>
              )}
              
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="h-11 w-full rounded-[10px] border border-white/20 bg-white/5 px-5 py-3 text-white hover:bg-white/10 hover:text-white sm:w-auto"
              >
                Close
              </Button>
              <Button
                type="submit"
                className="h-11 w-full rounded-[10px] border border-white/20 bg-gradient-to-r from-[#2563a6] to-[#347fc0] px-5 py-3 font-semibold text-white shadow-lg shadow-black/20 hover:from-[#347fc0] hover:to-[#4695d5] sm:w-auto"
              >
                {selectedEvent ? "Save Changes" : "Add Event"}
              </Button>
            </div>
          </form>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
