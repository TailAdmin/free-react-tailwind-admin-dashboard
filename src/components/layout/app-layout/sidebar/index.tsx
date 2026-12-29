
import { Sidebar, SidebarContent, useSidebar } from "@/components/ui/sidebar";
import { useState } from "react";
import { useAuth } from "@/contexts";
import { useLocation } from "react-router";
import { navItems, othersItems, supportItems } from "./data";
import AppSidebarHeader from "./sidebar-header";
import SidebarNavGroup from "./sidebar-nav-group";
import type { MenuType, NavItem } from "./types";
import { useModulePermissions } from "@/hooks/useModulePermissions";

const menuSections: { type: MenuType; labelKey: string; items: NavItem[] }[] = [
  { type: "main", labelKey: "groups.menu", items: navItems },
  { type: "support", labelKey: "groups.support", items: supportItems },
  { type: "others", labelKey: "groups.others", items: othersItems },
];

const findMatchingSubmenu = (path: string) => {
  for (const section of menuSections) {
    for (let index = 0; index < section.items.length; index++) {
      const nav = section.items[index];
      if (
        nav.subItems?.some(
          (subItem) =>
            subItem.path === path ||
            (subItem.path === "/ai-settings" &&
              path.startsWith("/ai-settings")),
        )
      ) {
        return { type: section.type, index };
      }
    }
  }
  return null;
};

export default function AppSidebar() {
  const { open, isMobile, isHovered } = useSidebar();
  const { pathname } = useLocation();
  const { profile } = useAuth();
  const { hasPermission } = useModulePermissions();

  const showContent = open || isHovered || isMobile;

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: MenuType;
    index: number;
  } | null>(() => findMatchingSubmenu(pathname));

  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenSubmenu(findMatchingSubmenu(pathname));
  }

  const handleSubmenuToggle = (index: number, menuType: MenuType) => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  const activeSections = menuSections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        const roleAllowed =
          !item.roles ||
          (profile?.role && item.roles.includes(profile.role));

        const permissionModules = [
          "dashboard",
          "specimenManagement",
          "staffManagement",
          "laboratoryManagement",
          "documentsLinks",
          "reports",
        ];

        const permissionAllowed =
          !permissionModules.includes(item.key) ||
          hasPermission(item.key);

        return roleAllowed && permissionAllowed;
      }),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <Sidebar
      side="left"
      collapsible="icon"
      className="border-e border-cyan-300/15 bg-[#071A33]/95 shadow-[8px_0_30px_rgba(0,0,0,0.2)] backdrop-blur-2xl"
    >
      <AppSidebarHeader showContent={showContent} />

      <SidebarContent className="overflow-y-auto bg-transparent px-4 py-3 duration-300 ease-linear">
        <nav className="mb-6">
          <div className="flex flex-col gap-5">
            {activeSections.map((section) => (
              <SidebarNavGroup
                key={section.type}
                labelKey={section.labelKey}
                menuType={section.type}
                items={section.items}
                openSubmenu={openSubmenu}
                showContent={showContent}
                pathname={pathname}
                onToggleSubmenu={handleSubmenuToggle}
              />
            ))}
          </div>
        </nav>
      </SidebarContent>
    </Sidebar>
  );
}
