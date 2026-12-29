
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTranslations } from "@/i18n";
import { BellIcon, DotIcon, XIcon } from "@/icons";
import { cn, getInitials } from "@/utils";
import { Fragment, useState } from "react";
import { Link } from "react-router";
import { notifications } from "./data";

export default function NotificationDropdown() {
  const t = useTranslations("header.notifications");
  const [isOpen, setIsOpen] = useState(false);
  const [notifying, setNotifying] = useState(notifications.length > 0);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      setNotifying(false);
    }
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="icon-lg"
            className="relative border border-cyan-300/20 bg-white/[0.04] text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.05)] backdrop-blur-xl transition-all hover:border-cyan-300/50 hover:bg-cyan-400/10 hover:text-cyan-300"
            aria-label="Toggle notifications"
          >
            <span
              className={cn(
                "absolute inset-e-0 -top-0.5 z-10 h-2 w-2 translate-x-1/2 rounded-full bg-cyan-300 rtl:-inset-e-1.5",
                !notifying ? "hidden" : "flex",
              )}
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" />
            </span>
            <BellIcon className="size-auto!" />
          </Button>
        }
      />

      <DropdownMenuContent
        align="end"
        sideOffset={12}
        className="w-87.5 overflow-hidden border border-cyan-300/20 bg-[#0B203B]/95 p-3 text-blue-100 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:w-90.25"
      >
        <div className="flex items-center justify-between pb-3">
          <h5 className="text-title-sm font-semibold text-white">
            {t("title")}
          </h5>

          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => setIsOpen(false)}
            className="text-blue-200/60 transition-colors hover:bg-cyan-400/10 hover:text-cyan-200"
            aria-label="Close notifications"
          >
            <XIcon className="size-5" />
          </Button>
        </div>

        <DropdownMenuSeparator className="my-0 bg-cyan-300/15" />

        <ScrollArea scrollbars="vertical" className="h-96">
          <div className="flex flex-col pe-2">
            {notifications.length === 0 ? (
              <div className="flex min-h-48 flex-col items-center justify-center gap-3 px-4 text-center">
                <div className="flex size-12 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-400/10">
                  <BellIcon className="size-6 text-cyan-300/70" />
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-100">
                    No notifications
                  </p>
                  <p className="mt-1 text-xs text-blue-200/50">
                    You're all caught up.
                  </p>
                </div>
              </div>
            ) : (
              notifications.map((item) => (
                <Fragment key={item.id}>
                  <DropdownMenuItem className="flex items-start gap-3 rounded-lg p-3 text-blue-100/80 transition-colors hover:bg-cyan-400/10 hover:text-white focus:bg-cyan-400/10">
                    <Avatar size="default">
                      <AvatarImage src={item.avatar} alt={item.name} />
                      <AvatarFallback>
                        {getInitials(item.name)}
                      </AvatarFallback>
                      <AvatarBadge variant={item.status} />
                    </Avatar>

                    <span className="block flex-1 text-start">
                      <span className="mb-1.5 block space-x-1 text-sm text-blue-200/70">
                        <span className="font-medium text-white">
                          {item.name}
                        </span>{" "}
                        <span>{t(item.actionKey)}</span>{" "}
                        <span className="font-medium text-cyan-200">
                          {item.project}
                        </span>
                      </span>

                      <span className="flex items-center gap-2 text-xs text-blue-200/50">
                        <span>{t("project")}</span>
                        <DotIcon className="size-2 text-cyan-300/60" />
                        <span>
                          {t(item.timeKey, { count: item.timeCount })}
                        </span>
                      </span>
                    </span>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator className="my-0.5 bg-cyan-300/10 last-of-type:hidden" />
                </Fragment>
              ))
            )}
          </div>
        </ScrollArea>

        <Button
          variant="outline"
          size="default"
          nativeButton={false}
          render={<Link to="/" />}
          className="mt-3 w-full border border-cyan-300/25 bg-cyan-400/[0.06] text-cyan-200 transition-all hover:border-cyan-300/50 hover:bg-cyan-400/10 hover:text-cyan-100"
          onClick={() => setIsOpen(false)}
        >
          {t("viewAll")}
        </Button>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
