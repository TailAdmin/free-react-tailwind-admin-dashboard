
import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useTranslations } from "@/i18n";
import { ChevronDownIcon } from "@/icons";
import { cn } from "@/utils";
import { Link } from "react-router";
import type { SubItem } from "./types";

interface SidebarSubmenuItemProps {
  subItem: SubItem;
  isActive: boolean;
  pathname: string;
}

export default function SidebarSubmenuItem({
  subItem,
  isActive,
  pathname,
}: SidebarSubmenuItemProps) {
  const t = useTranslations("sidebar");
  const hasSubItems = Boolean(subItem.subItems?.length);
  const hasActiveChild = Boolean(
    subItem.subItems?.some((item) => item.path === pathname),
  );
  const [isOpen, setIsOpen] = useState(hasActiveChild);

  const itemClass = cn(
    "group relative flex min-h-9 items-center gap-2 rounded-lg px-3 py-2 text-[12px] transition-all duration-200",
    isActive || hasActiveChild
      ? "border border-cyan-300/15 bg-cyan-400/[0.09] font-semibold text-cyan-200 shadow-[inset_0_0_12px_rgba(34,211,238,0.04)]"
      : "border border-transparent text-blue-100/55 hover:bg-white/[0.04] hover:text-cyan-100",
  );

  return (
    <li>
      {hasSubItems ? (
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleTrigger className={cn(itemClass, "w-full cursor-pointer")}>
            <span
              className={cn(
                "h-1.5 w-1.5 shrink-0 rounded-full",
                isOpen || hasActiveChild
                  ? "bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                  : "bg-blue-200/25 group-hover:bg-cyan-300/70",
              )}
            />

            <span className="min-w-0 flex-1 truncate text-start">
              {t(`items.${subItem.key}`)}
            </span>

            <ChevronDownIcon
              className={cn(
                "size-3.5 shrink-0 transition-transform duration-200",
                isOpen ? "rotate-180 text-cyan-300" : "text-blue-200/40",
              )}
            />
          </CollapsibleTrigger>

          <CollapsibleContent>
            <ul className="ms-4 mt-1 space-y-1 border-s border-cyan-300/15 ps-2">
              {subItem.subItems?.map((child) => (
                <SidebarSubmenuItem
                  key={child.key}
                  subItem={child}
                  isActive={child.path === pathname}
                  pathname={pathname}
                />
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      ) : (
        subItem.path && (
          <Link
            to={subItem.path}
            target={subItem.target}
            className={itemClass}
          >
            <span
              className={cn(
                "h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-200",
                isActive
                  ? "bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                  : "bg-blue-200/25 group-hover:bg-cyan-300/70",
              )}
            />

            <span className="min-w-0 flex-1 truncate">
              {t(`items.${subItem.key}`)}
            </span>
          </Link>
        )
      )}
    </li>
  );
}
