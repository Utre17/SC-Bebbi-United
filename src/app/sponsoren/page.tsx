import Link from "next/link";
import Image from "next/image";
import { buildMetadata } from "@/lib/metadata";
import { sponsors } from "@/content/sponsors";

export const metadata = buildMetadata({
  title: "Sponsoren | SC Bebbi United",
  description: "Unsere Sponsoren unterstützen den SC Bebbi United und die Förderung des Nachwuchses. Lernen Sie unsere Partner kennen.",
  path: "/sponsoren",
});

export default function SponsorsPage() {
  return (
    <main className="relative z-10 px-4 pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl space-y-6 sm:space-y-8">
        <section className="sponsor-panel" aria-labelledby="sponsor-heading">
          <div className="sponsor-panel-header">
            <h1 id="sponsor-heading">Unsere Sponsoren</h1>
            <p>Danke an unsere Partner, die SC Bebbi United unterstützen und die Förderung des Nachwuchses mit uns möglich machen.</p>
          </div>
          <div className="sponsor-grid">
            {sponsors.map((sponsor) => (
              <a key={sponsor.name} className="sponsor-card" href={sponsor.href} target="_blank" rel="noopener noreferrer" aria-label={`${sponsor.name} – ${sponsor.linkLabel} (öffnet in neuem Tab)`}>
                <div className="sponsor-logo-frame">
                  <Image className={`sponsor-logo sponsor-logo--${sponsor.logoType}`} src={sponsor.logo} alt="" width={360} height={120} unoptimized />
                </div>
                <div className="sponsor-card-copy">
                  <h2>{sponsor.name}</h2>
                  <p>{sponsor.description}</p>
                  <span className="sponsor-card-link">{sponsor.linkLabel} <span aria-hidden="true">↗</span></span>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section className="sponsor-partner-cta">
          <div>
            <h2>Partner werden</h2>
            <p>Unterstützen Sie die Nachwuchsförderung und das Vereinsleben in Basel. Wir freuen uns auf Ihre Anfrage.</p>
          </div>
          <Link href="/kontakt" className="sponsor-primary-link">Sponsoring anfragen <span aria-hidden="true">→</span></Link>
        </section>
      </div>
    </main>
  );
}
