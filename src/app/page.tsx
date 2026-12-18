import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/hero";
import { Matches } from "@/components/matches";
import { Icon } from "@/components/icon";
import { Partners, Join } from "@/components/club";
import { teams } from "@/content/site-data";
export default function Home() {
  return (
    <main>
      <Hero />
      <Matches />
      <section className="story" id="verein">
        <div className="photo">
          <Image src="/club/team.webp" fill unoptimized alt="" />
        </div>
        <div className="storybody">
          <div className="eyebrow">
            <i />
            Unser Verein
          </div>
          <h2>
            In Basel
            <br />
            zu Hause.
          </h2>
          <p>
            Seit 2025 spielen wir als SC Bebbi United in Basel. Bei uns
            trainieren Juniorinnen und Junioren in drei Teams. Du möchtest
            mitspielen? Komm zu einem Probetraining und lerne uns auf dem Platz
            kennen.
          </p>
          <div id="teams">
            {teams.map((t) => (
              <Link key={t.slug} href={"/teams#" + t.slug}>
                {t.name}
                <Icon name="arrowRight" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="news" className="wrap newsline">
        <h2>Vereinsnews</h2>
        <Link className="textlink" href="/news">
          Alle News <Icon name="arrowRight" />
        </Link>
      </section>
      <Join />
      <Partners />
    </main>
  );
}
