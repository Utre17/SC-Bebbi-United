import { buildMetadata } from "@/lib/metadata";
import { Banner } from "@/components/club";
export const metadata = buildMetadata({
  title: "Teams | SC Bebbi United",
  description:
    "Aktive Teams von SC Bebbi United mit kurzer Einordnung und offiziellen FVNWS-Links für Spielplan und Resultate.",
  path: "/teams",
});

import { teams } from "@/content/site-data";
import { Join } from "@/components/club";
import { Icon } from "@/components/icon";
export default function Teams() {
  return (
    <main>
      <Banner title="Unsere Teams" photo="team" />
      <section className="wrap blockspace">
        {teams.map((t) => (
          <article className="entry" key={t.slug} id={t.slug}>
            <h2>{t.name}</h2>
            <div>
              <p>{t.summary}</p>
              <p>{t.training}.</p>
              <a className="textlink" href={t.officialUrl}>
                Spiele und Tabelle beim FVNWS <Icon name="arrowUpRight" />
              </a>
            </div>
          </article>
        ))}
      </section>
      <Join />
    </main>
  );
}
