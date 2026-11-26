import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  IconArrowUpRight,
  IconChevronRight,
  IconMail,
  IconMapPin,
  IconMenu2,
  IconPhone,
} from "@tabler/icons-react";
import { cn } from "cn";
import { Logo } from "@/components/common/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { primaryNav } from "@/content/navigation";
import { site } from "@/content/site";

/**
 * Encabezado fijo con navegación principal y menú lateral
 * para pantallas pequeñas.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Logo />

        {/* Navegación de escritorio. */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
          {primaryNav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "relative py-2 text-[0.82rem] font-medium text-muted-foreground transition-colors hover:text-foreground",
                  isActive &&
                    "text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Button asChild className="hidden h-9 px-4 sm:inline-flex">
            <Link to="/cotizar">
              Cotizar
              <IconArrowUpRight data-icon="inline-end" />
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Abrir menú de navegación"
              >
                <IconMenu2 className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86%] max-w-sm gap-0 p-0">
              <SheetHeader className="border-b px-5 py-4 text-left">
                <SheetTitle className="sr-only">Navegación principal</SheetTitle>
                <Logo />
              </SheetHeader>

              <nav className="flex flex-col px-3 py-3" aria-label="Menú móvil">
                {primaryNav.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                        isActive && "bg-accent text-foreground",
                      )
                    }
                  >
                    {item.label}
                    <IconChevronRight className="size-4 opacity-50" />
                  </NavLink>
                ))}
              </nav>

              <Separator />

              <div className="space-y-3 px-5 py-5 text-sm">
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground"
                >
                  <IconPhone className="size-4 text-primary" />
                  {site.phone}
                </a>
                <a
                  href={site.emailHref}
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground"
                >
                  <IconMail className="size-4 text-primary" />
                  {site.email}
                </a>
                <p className="flex items-center gap-2.5 text-muted-foreground">
                  <IconMapPin className="size-4 text-primary" />
                  {site.location}
                </p>
              </div>

              <SheetFooter className="mt-auto border-t p-4">
                <SheetClose asChild>
                  <Button asChild className="h-10 w-full">
                    <Link to="/cotizar">
                      Solicitar cotización
                      <IconArrowUpRight data-icon="inline-end" />
                    </Link>
                  </Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
