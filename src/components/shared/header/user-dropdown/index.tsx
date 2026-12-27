
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown";
import { useAuth } from "@/contexts";
import { useChangeLocale, useLocale, useTranslations } from "@/i18n";
import { getLanguage, languages } from "@/i18n/languages";
import type { Locale } from "@/i18n/routing";
import {
  ChevronDownIcon,
  GearIcon,
  GlobeIcon,
  InfoCircleIcon,
  LogOutIcon,
  UserCircleIcon,
} from "@/icons";
import { cn } from "@/utils";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";

export default function UserDropdown() {
  const t = useTranslations("userDropdown");
  const locale = useLocale() as Locale;
  const navigate = useNavigate();
  const changeLocale = useChangeLocale();
  const { pathname } = useLocation();
  const { user, profile, signOut } = useAuth();

  const [isOpen, setIsOpen] = useState(false);

  const currentLang = getLanguage(locale);
  const CurrentFlagIcon = currentLang.FlagIcon;

  const roleLabels: Record<string, string> = {
    super_admin: "Super Admin",
    pegawai_sains: "Pegawai Sains",
    pakar_patologi: "Pakar Patologi",
    staff: "Staff",
  };

  const displayName =
    profile?.full_name || user?.email?.split("@")[0] || "Pengguna";

  const roleLabel = profile?.role
    ? roleLabels[profile.role] || profile.role
    : "Pengguna";

  const handleSelectLanguage = (id: Locale) => {
    changeLocale(id);
    navigate(pathname, { replace: true });
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/signin", { replace: true });
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  const menuItemClass =
    "cursor-pointer rounded-lg text-blue-100/80 transition-all hover:bg-cyan-400/10 hover:text-cyan-200 focus:bg-cyan-400/10 focus:text-cyan-200";

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger
        className={cn(
          "dropdown-toggle flex items-center rounded-xl border border-transparent px-2 py-1.5 text-blue-100/80 transition-all",
          "hover:border-cyan-300/20 hover:bg-white/[0.04] hover:text-white",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40",
        )}
      >
        <span className="me-3 flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-cyan-300/40 bg-[#102642] shadow-[0_0_14px_rgba(34,211,238,0.12)]">
          <img
            src={profile?.avatar_url || "/images/user/owner.png"}
            alt={displayName}
            className="size-11 rounded-full object-cover"
          />
        </span>

        <span className="me-2 hidden text-sm font-semibold text-white sm:block">
          {displayName}
        </span>

        <Badge
          variant="light"
          color="gray"
          size="sm"
          className="hidden border border-cyan-300/20 bg-cyan-400/10 text-cyan-200 sm:inline-flex"
        >
          {roleLabel}
        </Badge>

        <ChevronDownIcon
          className={cn(
            "ms-2 size-5 text-cyan-200/70 transition-transform duration-200",
            isOpen ? "rotate-180" : "rotate-0",
          )}
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={12}
        className="w-72 border border-cyan-300/20 bg-[#0B203B]/95 p-3 text-blue-100 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
      >
        <div className="rounded-xl border border-cyan-300/10 bg-white/[0.04] px-3 py-3">
          <span className="block text-sm font-semibold text-white">
            {displayName}
          </span>

          <span className="mt-1 block text-xs text-blue-200/60">
            {user?.email}
          </span>

          <span className="mt-1 block text-xs text-blue-200/60">
            {profile?.position || "Jawatan belum ditetapkan"}
          </span>

          <div className="mt-3">
            <Badge
              variant="light"
              color="gray"
              size="sm"
              className="border border-cyan-300/20 bg-cyan-400/10 text-cyan-200"
            >
              {roleLabel}
            </Badge>
          </div>
        </div>

        <DropdownMenuSeparator className="my-2 bg-cyan-300/15" />

        <DropdownMenuItem
          render={<Link to="/profile" />}
          className={menuItemClass}
        >
          <UserCircleIcon className="size-5 text-cyan-300" />
          {t("editProfile")}
        </DropdownMenuItem>

        <DropdownMenuItem
          render={<Link to="/profile" />}
          className={menuItemClass}
        >
          <GearIcon className="size-5 text-cyan-300" />
          {t("accountSettings")}
        </DropdownMenuItem>

        <DropdownMenuItem
          render={<Link to="/profile" />}
          className={menuItemClass}
        >
          <InfoCircleIcon className="size-5 text-cyan-300" />
          {t("support")}
        </DropdownMenuItem>

        <DropdownMenuSub>
          <DropdownMenuSubTrigger className={menuItemClass}>
            <GlobeIcon className="size-5 text-cyan-300" />
            <span>{t("language")}</span>

            <Badge
              variant="light"
              color="gray"
              size="sm"
              className="ms-auto me-1 h-auto gap-1.5 border border-cyan-300/20 bg-cyan-400/10 px-2 py-1 text-xs font-medium text-cyan-200 [&>svg]:size-3.5"
            >
              <span>{currentLang.shortName}</span>
              <CurrentFlagIcon className="size-3.5 shrink-0 overflow-hidden rounded-full" />
            </Badge>
          </DropdownMenuSubTrigger>

          <DropdownMenuPortal>
            <DropdownMenuSubContent className="w-56 border border-cyan-300/20 bg-[#0B203B]/95 p-2 text-blue-100 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
              {languages.map((language) => {
                const isSelected = locale === language.id;
                const FlagIcon = language.FlagIcon;

                return (
                  <DropdownMenuItem
                    key={language.id}
                    onClick={() => handleSelectLanguage(language.id)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-2 rounded-lg text-blue-100/80 hover:bg-cyan-400/10 hover:text-cyan-200 focus:bg-cyan-400/10 focus:text-cyan-200",
                      isSelected &&
                        "bg-cyan-400/10 text-cyan-200",
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          "size-1.5 shrink-0 rounded-full transition-opacity",
                          isSelected
                            ? "bg-cyan-300 opacity-100"
                            : "opacity-0",
                        )}
                      />

                      <FlagIcon className="size-5 shrink-0 overflow-hidden rounded-full" />
                      <span className="truncate">{language.name}</span>
                    </span>

                    {language.badge && (
                      <Badge
                        variant="light"
                        color="warning"
                        className="rounded text-xs"
                      >
                        {language.badge}
                      </Badge>
                    )}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>

        <DropdownMenuSeparator className="my-2 bg-cyan-300/15" />

        <DropdownMenuItem
          variant="destructive"
          onClick={handleSignOut}
          className="cursor-pointer rounded-lg transition-all hover:bg-red-500/10"
        >
          <LogOutIcon className="size-5" />
          {t("signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
