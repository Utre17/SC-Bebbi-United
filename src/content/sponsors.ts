/** The jersey sponsors supplied by the club. Keep the public roster here. */
export const sponsors = [
  {
    name: "Zeltner Umzugslogistik",
    description: "Umzüge und Logistik",
    logo: "/assets/images/sponsors/zeltner-logo.png",
    href: "https://www.umzugslogistik.ch/",
    linkLabel: "Website",
    logoType: "wide",
  },
  {
    name: "Driver",
    description: "Reifen und Autoservice",
    logo: "/assets/images/sponsors/driver-logo.svg",
    href: "https://www.drivercenter.eu/de-ch/",
    linkLabel: "Website",
    logoType: "driver",
  },
  {
    name: "Pizzeria da Donna Imma",
    description: "Pizzeria und Catering",
    logo: "/assets/images/sponsors/donna-logo.png",
    href: "https://donnaimmapre.netlify.app/",
    linkLabel: "Website",
    logoType: "round",
  },
  {
    name: "Foto & Architektur + Design",
    description: "Dino Esposito",
    logo: "/assets/images/sponsors/dino-logo-restored.webp",
    href: "https://www.local.ch/de/d/oberwil-bl/4104/fotograf-fotoatelier/foto-architektur-design-E0qgkRvQADhIafU0z92hzA",
    linkLabel: "Firmenprofil",
    logoType: "wide",
  },
] as const;

// The homepage still renders legacy HTML. Escape static sponsor values explicitly
// so the same roster can be rendered there without copying the content.
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c] ?? c);
}

export function sponsorGridMarkup() {
  return `<div class="sponsor-grid">${sponsors.map((sponsor) => `
    <a class="sponsor-card" href="${escapeHtml(sponsor.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(sponsor.name)} – ${escapeHtml(sponsor.linkLabel)} (öffnet in neuem Tab)">
      <div class="sponsor-logo-frame"><img class="sponsor-logo sponsor-logo--${sponsor.logoType}" src="${sponsor.logo}" alt="" loading="lazy" decoding="async"></div>
      <div class="sponsor-card-copy"><h3>${escapeHtml(sponsor.name)}</h3><p>${escapeHtml(sponsor.description)}</p><span class="sponsor-card-link">${escapeHtml(sponsor.linkLabel)} <span aria-hidden="true">↗</span></span></div>
    </a>`).join("")}</div>`;
}
