
import { SidebarHeader } from "@/components/ui/sidebar";
import { cn } from "@/utils";
import { Link } from "react-router";

interface AppSidebarHeaderProps {
  showContent: boolean;
}

export default function AppSidebarHeader({
  showContent,
}: AppSidebarHeaderProps) {
  return (
    <SidebarHeader className="border-b border-cyan-300/15 bg-gradient-to-r from-[#0D2948]/80 to-[#071A33]/90 px-4 pb-5 pt-5">
      <Link
        to="/"
        className={cn(
          "group flex items-center gap-3 rounded-xl transition-all duration-300",
          !showContent ? "justify-center" : "justify-start",
        )}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/[0.06] shadow-[0_0_18px_rgba(34,211,238,0.10)] transition-all duration-300 group-hover:border-cyan-300/50 group-hover:shadow-[0_0_22px_rgba(34,211,238,0.18)]">
          <img
            src="/images/logo/logo-anapath.png"
            alt="AnaPath JPMP"
            className="h-10 w-10 object-contain"
          />
        </div>

        {showContent && (
          <div className="flex min-w-0 flex-col">
            <span className="text-base font-bold tracking-wide text-white">
              AnaPath JPMP
            </span>
            <span className="mt-0.5 text-[11px] font-medium tracking-wide text-cyan-200/65">
              Unit Patologi Anatomi
            </span>
          </div>
        )}
      </Link>
    </SidebarHeader>
  );
}
