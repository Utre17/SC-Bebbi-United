import { buildMetadata } from "@/lib/metadata";
import { Banner } from "@/components/club";
export const metadata = buildMetadata({
  title: "Shop | SC Bebbi United",
  description:
    "Vereinskleidung und Fanartikel des SC Bebbi United. Der Shop ist in Vorbereitung.",
  path: "/shop",
});

import Link from "next/link";
import { Icon } from "@/components/icon";
export default function Shop() {
  return (
    <main>
      <Banner title="Clubshop" photo="nine" />
      <section className="wrap blockspace">
        <article className="entry">
          <h2>In Vorbereitung</h2>
          <div>
            <p>
              Der Clubshop ist noch geschlossen. Bei Fragen zu Vereinskleidung
              und Fanartikeln kannst du dich direkt bei uns melden.
            </p>
            <Link className="textlink" href="/kontakt">
              Kontakt aufnehmen <Icon name="arrowRight" />
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}
