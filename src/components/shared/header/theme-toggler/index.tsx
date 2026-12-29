
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/theme-context";
import { MoonIcon, SunIcon } from "@/icons";

export default function ThemeToggleButton() {
  const { toggleTheme, theme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon-lg"
      className="relative border border-cyan-300/20 bg-white/[0.04] text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.05)] backdrop-blur-xl transition-all hover:border-cyan-300/50 hover:bg-cyan-400/10 hover:text-cyan-300"
      aria-label="Toggle theme"
      onClick={toggleTheme}
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
}
