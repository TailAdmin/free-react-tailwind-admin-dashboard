
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
} from "@/components/ui/sidebar";
import { useTranslations } from "@/i18n";
import { HorizontalDotsIcon } from "@/icons";
import { cn } from "@/utils";
import SidebarMenuItem from "./sidebar-menu-item";
import type { MenuType, NavItem } from "./types";

interface SidebarNavGroupProps {
  labelKey: string;
  menuType: MenuType;
  items: NavItem[];
  openSubmenu: { type: MenuType; index: number } | null;
  showContent: boolean;
  pathname: string;
  onToggleSubmenu: (index: number, menuType: MenuType) => void;
}

export default function SidebarNavGroup({
  labelKey,
  menuType,
  items,
  openSubmenu,
  showContent,
  pathname,
  onToggleSubmenu,
}: SidebarNavGroupProps) {
  const t = useTranslations("sidebar");

  return (
    <SidebarGroup className="p-0">
      <SidebarGroupLabel
        className={cn(
          "mb-3 flex h-auto min-h-6 items-center gap-2 px-2 text-[10px] font-bold uppercase leading-5 tracking-[0.18em] text-cyan-200/55",
          !showContent ? "xl:justify-center" : "justify-start",
        )}
      >
        {showContent ? (
          <>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70 shadow-[0_0_8px_rgba(34,211,238,0.45)]" />
            {t(labelKey)}
          </>
        ) : (
          <HorizontalDotsIcon className="size-4 text-cyan-300/70" />
        )}
      </SidebarGroupLabel>

      <SidebarMenu className="gap-1.5">
        {items.map((nav, index) => (
          <SidebarMenuItem
            key={nav.key}
            nav={nav}
            isOpen={
              openSubmenu?.type === menuType && openSubmenu?.index === index
            }
            showContent={showContent}
            pathname={pathname}
            onToggle={() => onToggleSubmenu(index, menuType)}
          />
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
