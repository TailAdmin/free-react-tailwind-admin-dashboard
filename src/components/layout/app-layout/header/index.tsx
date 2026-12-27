
import NotificationDropdown from "@/components/shared/header/notification-dropdown";
import ThemeToggleButton from "@/components/shared/header/theme-toggler";
import UserDropdown from "@/components/shared/header/user-dropdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useSidebar } from "@/components/ui/sidebar";
import { useTranslations } from "@/i18n";
import { HorizontalDotsIcon, MenuTwoIcon, SearchIcon, XIcon } from "@/icons";
import { cn } from "@/utils";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

export default function AppHeader() {
  const t = useTranslations("header");
  const inputRef = useRef<HTMLInputElement>(null);
  const [isApplicationMenuOpen, setApplicationMenuOpen] = useState(false);
  const { openMobile, toggleSidebar } = useSidebar();

  const toggleApplicationMenu = () => {
    setApplicationMenuOpen(!isApplicationMenuOpen);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 flex w-full shrink-0 border-b border-cyan-300/15 bg-[#071A33]/90 shadow-[0_4px_25px_rgba(0,0,0,0.25)] backdrop-blur-2xl">
      <div className="flex grow flex-col items-center justify-between xl:flex-row xl:px-6">
        {/* Left side content */}
        <div className="flex w-full items-center justify-between gap-2 border-b border-cyan-300/10 px-3 py-3 sm:gap-4 xl:justify-normal xl:border-b-0 xl:px-0 xl:py-4">
          <Button
            variant="outline"
            size="icon"
            className="border border-cyan-300/20 bg-white/[0.04] text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.05)] backdrop-blur-xl transition-all hover:border-cyan-300/50 hover:bg-cyan-400/10 hover:text-cyan-300 lg:size-11"
            onClick={toggleSidebar}
            aria-label={t("toggleSidebar")}
          >
            {openMobile ? (
              <XIcon className="size-6" />
            ) : (
              <MenuTwoIcon className="size-auto! rtl:-scale-x-100" />
            )}
          </Button>

          <Link to="/" className="flex items-center gap-2 xl:hidden">
            <img
              className="h-10 w-10 object-contain"
              src="/images/logo/logo-anapath.png"
              alt="AnaPath JPMP"
            />
            <span className="text-sm font-bold tracking-wide text-white">
              AnaPath <span className="text-cyan-300">JPMP</span>
            </span>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleApplicationMenu}
            aria-label="Toggle application menu"
            className="border border-cyan-300/15 bg-white/[0.03] text-cyan-200 transition-all hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-cyan-300 xl:hidden"
          >
            <HorizontalDotsIcon />
          </Button>

          <div className="hidden xl:block">
            <form onSubmit={(e) => e.preventDefault()}>
              <Field className="xl:w-107.5">
                <InputGroup className="border border-cyan-300/20 bg-[#102642]/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl transition-all focus-within:border-cyan-300/50 focus-within:shadow-[0_0_15px_rgba(34,211,238,0.12)]">
                  <InputGroupAddon align="inline-start">
                    <SearchIcon className="size-5 text-cyan-300/70" />
                  </InputGroupAddon>
                  <InputGroupInput
                    ref={inputRef}
                    type="text"
                    placeholder={t("searchPlaceholder")}
                    className="text-white placeholder:text-blue-200/40"
                  />
                  <InputGroupAddon align="inline-end">
                    <Badge
                      variant="light"
                      color="gray"
                      size="sm"
                      className="cursor-pointer gap-0.5 rounded-lg border border-cyan-300/20 bg-[#173653]/80 px-1.75 py-[4.5px] text-xs tracking-[-0.2px] text-cyan-100/70 shadow-none"
                    >
                      <span>⌘</span>
                      <span>K</span>
                    </Badge>
                  </InputGroupAddon>
                </InputGroup>
              </Field>
            </form>
          </div>
        </div>

        {/* Right side content */}
        <div
          className={cn(
            "flex w-full items-center justify-between gap-4 border-b border-cyan-300/10 bg-[#0B203B]/50 px-5 py-4 xl:border-0 xl:bg-transparent xl:px-0 xl:shadow-none",
            isApplicationMenuOpen ? "flex" : "hidden",
          )}
        >
          <div className="flex items-center gap-2 2xsm:gap-3">
            <ThemeToggleButton />
            <NotificationDropdown />
          </div>

          <UserDropdown />
        </div>
      </div>
    </header>
  );
}
