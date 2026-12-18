import { buildMetadata } from "@/lib/metadata";
import { Banner } from "@/components/club";
export const metadata = buildMetadata({
  title: "News | SC Bebbi United",
  description:
    "Aktuelles vom SC Bebbi United, unseren Teams und Trikotpartnern.",
  path: "/news",
});

import { contactDetails } from "@/content/site-data";
import { Icon } from "@/components/icon";
import Link from "next/link";
export default function News() {
  return (
    <main>
      <Banner title="Vereinsnews" photo="team" />
      <div className="wrap blockspace">
        <article className="entry">
          <h2>Auf unserem Trikot</h2>
          <div>
            <p>
              Zeltner Umzugslogistik, Driver, Pizzeria da Donna Imma und Dino
              Esposito unterstützen unseren Nachwuchs. Vielen Dank an alle vier
              Trikotpartner!
            </p>
            <Link href="/sponsoren" className="textlink">
              Unsere Sponsoren <Icon name="arrowRight" />
            </Link>
          </div>
        </article>
        <article className="entry">
          <h2>Herbstrunde 2026</h2>
          <div>
            <p>
              Die Spielpläne der Juniorinnen FF-17, FF-14 und der Junioren C
              findest du im Matchcenter. Die Resultate führt der Fussballverband
              Nordwestschweiz.
            </p>
            <Link className="textlink" href="/#matchcenter">
              Zum Matchcenter <Icon name="arrowRight" />
            </Link>
          </div>
        </article>
        <article className="entry">
          <h2>Am Spielfeldrand</h2>
          <div>
            <p>
              Folge dem Verein auf Instagram für Einblicke ins Training und in
              den Spielbetrieb.
            </p>
            <a className="textlink" href={contactDetails.instagram}>
              @sc.bebbi.united <Icon name="arrowUpRight" />
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}
