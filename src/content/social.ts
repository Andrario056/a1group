/**
 * Redes sociales de A1 Group.
 * `href` apunta al perfil público y `embedUrl` a una publicación destacada
 * (por ejemplo, https://www.instagram.com/p/<id>/embed). Mientras estén
 * vacíos, la sección muestra espacios reservados con la identidad de cada red.
 */
export type SocialNetwork = {
  id: "instagram" | "facebook" | "tiktok";
  label: string;
  href: string;
  embedUrl: string;
};

export const socials: SocialNetwork[] = [
  { id: "instagram", label: "Instagram", href: "", embedUrl: "" },
  { id: "facebook", label: "Facebook", href: "", embedUrl: "" },
  { id: "tiktok", label: "TikTok", href: "", embedUrl: "" },
];
