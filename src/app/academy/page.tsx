import { buildMetadata } from "@/lib/metadata";
import { Banner } from "@/components/club";
export const metadata = buildMetadata({
  title: "Academy | SC Bebbi United",
  description:
    "Die Academy von SC Bebbi United mit Fokus auf technische, taktische und mentale Entwicklung im Nachwuchs.",
  path: "/academy",
});

import { Join } from "@/components/club";
const training = [
  [
    "Technik",
    "Wir üben, den ersten Ballkontakt in die richtige Richtung mitzunehmen, mit beiden Füssen zu passen und unter Druck zu dribbeln.",
  ],
  [
    "Spielverständnis",
    "Wann spiele ich ab? Wo kann ich mich anbieten? In kleinen Spielformen lernen wir, freie Räume zu erkennen und zu nutzen.",
  ],
  [
    "Teamgeist",
    "Nach einem Fehler helfen wir einander. Auf dem Platz heisst das auch, miteinander zu reden, füreinander zu laufen und Verantwortung zu übernehmen.",
  ],
];
export default function Academy() {
  return (
    <main>
      <Banner title="Academy" />
      <section className="wrap blockspace">
        {training.map(([title, copy]) => (
          <article className="entry" key={title}>
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </section>
      <Join />
    </main>
  );
}
