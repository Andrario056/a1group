import { Link } from "react-router-dom";
import { IconClock, IconMail, IconMapPin, IconPhone } from "@tabler/icons-react";
import { Logo } from "@/components/common/Logo";
import { Separator } from "@/components/ui/separator";
import { footerGroups } from "@/content/navigation";
import { site } from "@/content/site";

/**
 * Pie de página institucional. Mantiene un único lugar para los enlaces
 * secundarios y los datos de contacto.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#07212f] text-slate-300">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo inverted />
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Soluciones de medición de agua y respaldo eléctrico para condominios, comercios e
              industrias.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={site.phoneHref}
                className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
              >
                <IconPhone className="size-4 text-primary" />
                {site.phone}
              </a>
              <a
                href={site.emailHref}
                className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
              >
                <IconMail className="size-4 text-primary" />
                {site.email}
              </a>
              <p className="flex items-center gap-2.5 text-slate-400">
                <IconMapPin className="size-4 text-primary" />
                {site.location}
              </p>
              <p className="flex items-center gap-2.5 text-slate-400">
                <IconClock className="size-4 text-primary" />
                {site.schedule}
              </p>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col gap-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. Todos los derechos reservados.
          </p>
          <p className="uppercase tracking-[0.16em]">Nueva Esparta · Venezuela</p>
        </div>
      </div>
    </footer>
  );
}
