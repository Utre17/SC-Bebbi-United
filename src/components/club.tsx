import Link from "next/link";
import Image from "next/image";
import { Icon } from "./icon";
import { sponsors } from "@/content/sponsors";
export function Partners({ full = false }: { full?: boolean }) {
  return (
    <section id="sponsoren" className="wrap blockspace">
      <div className="sectionhead">
        <h2>Unsere Sponsoren</h2>
        {!full && (
          <Link href="/sponsoren" className="textlink">
            Alle Partner <Icon name="arrowRight" />
          </Link>
        )}
      </div>
      <div className="partners">
        {sponsors.map((s) => (
          <a
            key={s.name}
            href={s.href}
            aria-label={s.name + " – " + s.description}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className={"brand " + s.logoType}>
              <Image fill unoptimized src={s.logo} alt={s.name} />
            </div>
            {full && (
              <div className="partnerInfo">
                <strong>{s.name}</strong>
                <p>{s.description}</p>
                <span className="textlink">
                  {s.linkLabel}
                  <Icon name="arrowUpRight" />
                </span>
              </div>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
export function Banner({
  title,
  photo = "field",
}: {
  title: string;
  photo?: string;
}) {
  return (
    <section className="banner">
      <Image
        src={"/club/" + photo + ".webp"}
        fill
        priority
        unoptimized
        alt=""
      />
      <div className="wrap">
        <div className="eyebrow">
          <i />
          SC Bebbi United Basel
        </div>
        <h1>{title}</h1>
      </div>
    </section>
  );
}
export function Join({ partner = false }: { partner?: boolean }) {
  return (
    <section className="join" id="mitmachen">
      <div className="wrap">
        <h2>{partner ? "Partner werden" : "Lust auf Fussball?"}</h2>
        <Link className="action" href="/kontakt#anfrage">
          {partner ? "Sponsoring anfragen" : "Probetraining anfragen"}{" "}
          <Icon name="arrowUpRight" />
        </Link>
      </div>
    </section>
  );
}
