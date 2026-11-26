import { IconMoon, IconSun } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextLabel = theme === "dark" ? "Activar tema claro" : "Activar tema oscuro";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={nextLabel}
      title={nextLabel}
      className="text-muted-foreground hover:text-foreground"
    >
      <IconMoon className="size-4 dark:hidden" />
      <IconSun className="hidden size-4 dark:block" />
    </Button>
  );
}
