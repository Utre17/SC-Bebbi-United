import { buildMetadata } from "@/lib/metadata";
import { Banner } from "@/components/club";
export const metadata = buildMetadata({
  title: "Kontakt | SC Bebbi United",
  description:
    "Kontaktseite von SC Bebbi United für Probetraining, allgemeine Fragen und Sponsoring-Anfragen.",
  path: "/kontakt",
});

import { ContactForm } from "@/components/contact-form";
import { contactDetails as club } from "@/content/site-data";
export default function Contact() {
  return (
    <main>
      <Banner title="Kontakt" photo="nine" />
      <section className="wrap blockspace contact" id="anfrage">
        <div>
          <h2>Schreib uns</h2>
          <p>
            Für ein Probetraining schreib uns bitte dein Alter und für welches
            Team du dich interessierst. Wir vereinbaren dann einen Termin mit
            dir.
          </p>
          {club.contacts.map((c) => (
            <a key={c.href} href={c.href}>
              {c.label}
              <strong>{c.value}</strong>
            </a>
          ))}
          <a href={"mailto:" + club.email}>{club.email}</a>
        </div>
        <ContactForm variant="light" />
      </section>
    </main>
  );
}
