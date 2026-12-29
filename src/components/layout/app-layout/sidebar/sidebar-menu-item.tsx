
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { SidebarMenuItem as UiSidebarMenuItem } from "@/components/ui/sidebar";
import { useTranslations } from "@/i18n";
import { ChevronDownIcon } from "@/icons";
import { cn } from "@/utils";
import { Link } from "react-router";
import SidebarSubmenuItem from "./sidebar-submenu-item";
import type { NavItem } from "./types";

interface SidebarMenuItemProps {
  nav: NavItem;
  isOpen: boolean;
  showContent: boolean;
  pathname: string;
  onToggle: () => void;
}

export default function SidebarMenuItem({
  nav,
  isOpen,
  showContent,
  pathname,
  onToggle,
}: SidebarMenuItemProps) {
  const t = useTranslations("sidebar");

  const hasSubItems = Boolean(nav.subItems?.length);
  const hasActiveChild = Boolean(
    nav.subItems?.some(
      (subItem) =>
        subItem.path === pathname ||
        (subItem.path === "/ai-settings" &&
          pathname.startsWith("/ai-settings")),
    ),
  );

  const isDirectActive = Boolean(nav.path && nav.path === pathname);
  const isItemActive = hasSubItems ? isOpen || hasActiveChild : isDirectActive;
  const isPanelOpen = showContent && isOpen;

  const menuClass = cn(
    "group relative flex min-h-11 w-full items-center gap-3 overflow-hidden rounded-xl border px-3 py-2.5 transition-all duration-200",
    isItemActive
      ? "border-cyan-300/30 bg-gradient-to-r from-[#16466B]/90 to-[#103451]/75 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_0_16px_rgba(34,211,238,0.08)]"
      : "border-transparent bg-transparent text-blue-100/65 hover:border-cyan-300/15 hover:bg-cyan-400/[0.07] hover:text-cyan-100",
    !showContent && "justify-center px-2",
  );

  const iconClass = cn(
    "flex shrink-0 items-center justify-center transition-colors duration-200 [&_svg]:size-5",
    isItemActive
      ? "text-cyan-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.35)]"
      : "text-blue-200/55 group-hover:text-cyan-300",
  );

  return (
    <UiSidebarMenuItem>
      {hasSubItems ? (
        <Collapsible open={isPanelOpen} onOpenChange={onToggle}>
          <CollapsibleTrigger className={cn(menuClass, "cursor-pointer")}>
            {isItemActive && (
              <span className="absolute inset-y-2 start-0 w-0.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            )}

            <span className={iconClass}>{nav.icon}</span>

            {showContent && (
              <span className="min-w-0 flex-1 truncate text-start text-[13px] font-medium">
                {t(`items.${nav.key}`)}
              </span>
            )}

            {nav.new && showContent && (
              <span
                className={cn(
                  "ms-auto rounded-md border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide",
                  isItemActive
                    ? "border-cyan-300/30 bg-cyan-400/10 text-cyan-200"
                    : "border-blue-300/15 bg-white/[0.04] text-blue-200/60",
                )}
              >
                {t("badges.new")}
              </span>
            )}

            {showContent && (
              <ChevronDownIcon
                className={cn(
                  "ms-auto size-4 shrink-0 transition-transform duration-200",
                  isOpen
                    ? "rotate-180 text-cyan-300"
                    : "text-blue-200/40 group-hover:text-cyan-200",
                )}
              />
            )}
          </CollapsibleTrigger>

          <CollapsibleContent>
            <ul className="ms-5 mt-2 space-y-1 border-s border-cyan-300/15 ps-3">
              {nav.subItems?.map((subItem) => (
                <SidebarSubmenuItem
                key={subItem.key}
                subItem={subItem}
                isActive={
                  subItem.path === pathname ||
                  (subItem.path === "/ai-settings" &&
                    pathname.startsWith("/ai-settings"))
                }
                pathname={pathname}
              />
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      ) : (
        nav.path && (
          <Link
            to={nav.path}
            target={nav.target}
            className={menuClass}
          >
            {isItemActive && (
              <span className="absolute inset-y-2 start-0 w-0.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            )}

            <span className={iconClass}>{nav.icon}</span>

            {showContent && (
              <span className="min-w-0 flex-1 truncate text-start text-[13px] font-medium">
                {t(`items.${nav.key}`)}
              </span>
            )}
          </Link>
        )
      )}
    </UiSidebarMenuItem>
  );
}
